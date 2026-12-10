import "server-only";

import { randomBytes, randomInt } from "node:crypto";
import { getQuestion } from "../questions";
import { drawQuestions, getQuiz, POINTS_MULTIPLIER, QUESTION_SECONDS } from "../quizzes";
import { arrange } from "../shuffle";
import type { GameView, Phase, RankedPlayer, RankedTeam } from "../game-types";
import { AVATARS, MAX_TEAMS, streakBonus, TIMER_CHOICES } from "../live-options";
import { hashToObject, kv } from "./kv";

// Key layout (all keys expire after TTL):
//   g:{pin}            game state JSON, written by the host only
//   g:{pin}:p          hash playerId -> {id,name}
//   g:{pin}:n          hash lower-case name -> playerId (keeps nicknames unique)
//   g:{pin}:a:{i}      hash playerId -> {choice,correct,points} for question i
//   g:{pin}:h          host heartbeat
//   stats:q            hash "{questionId}:n" / "{questionId}:c" answered / correct counts (no expiry)
// Players only ever add hash fields (HSETNX), so concurrent answers never overwrite each other.

const TTL = 6 * 60 * 60; // seconds
const GRACE_MS = 1500; // network allowance after the timer ends
const MAX_PLAYERS = 200;
// The host screen refreshes a heartbeat key on every poll. If the host is gone
// this long (closed the tab, lost connection), the game ends for everyone.
const HOST_GONE_SEC = 5 * 60;

type State = {
  pin: string;
  quizId: string;
  hostKey: string;
  /** This game's questions, drawn at random when it was created. */
  questionIds: string[];
  phase: Phase;
  qIndex: number;
  questionStartedAt: number;
  timeLimitMs: number;
  /** Ended by the host's End button or because the host left, not by finishing all questions. */
  endedEarly?: boolean;
  /** Team names when playing in teams; empty = everyone for themselves. */
  teams?: string[];
  /** Set while the host has paused the current question. */
  pausedAt?: number | null;
  /** Question indexes the host skipped: not scored, don't break streaks. */
  skipped?: number[];
};

type Player = { id: string; name: string; avatar?: string; team?: string };
/** `ms` = time taken to answer; `points` = speed points before any bonus. */
type Answer = { choice: number; correct: boolean; points: number; ms?: number };

/** Extra points for the 1st, 2nd and 3rd fastest correct answers to each question. */
export const SPEED_BONUS = [300, 200, 100];

/** Speed points: 1000 for an instant correct answer, falling to 200 at the buzzer. */
function speedPoints(elapsed: number, limit: number) {
  const ratio = Math.min(1, Math.max(0, elapsed / limit));
  return Math.round(1000 - 800 * ratio);
}

/** Each player's total for one question (speed points + fastest bonus), and the fastest players. */
function scoreQuestion(answers: Record<string, Answer>, multiplier = 1) {
  const fastest = Object.entries(answers)
    .filter(([, a]) => a.correct)
    .sort(([, a], [, b]) => (a.ms ?? Infinity) - (b.ms ?? Infinity))
    .slice(0, SPEED_BONUS.length);
  const bonus = new Map(fastest.map(([pid], i) => [pid, Math.round(SPEED_BONUS[i] * multiplier)]));
  const totals = new Map(Object.entries(answers).map(([pid, a]) => [pid, a.points + (bonus.get(pid) ?? 0)]));
  return { totals, bonus, fastest: fastest.map(([pid, a]) => ({ pid, ms: a.ms ?? 0 })) };
}

export class GameError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

const key = (pin: string, ...parts: (string | number)[]) => ["g", pin, ...parts].join(":");

async function load(pin: string): Promise<State> {
  if (!/^\d{6}$/.test(pin)) throw new GameError("Game not found", 404);
  const [raw] = await kv.run([["GET", key(pin)]]);
  if (!raw) throw new GameError("Game not found", 404);
  return JSON.parse(raw as string) as State;
}

async function save(s: State) {
  await kv.run([["SET", key(s.pin), JSON.stringify(s), "EX", TTL]]);
}

export const STATS_KEY = "stats:q";

export async function createGame(
  quizId: string,
  seen: string[] = [],
  opts: { seconds?: number; teams?: string[] } = {},
) {
  const quiz = getQuiz(quizId);
  if (!quiz) throw new GameError("Unknown quiz");
  const seconds = (TIMER_CHOICES as readonly number[]).includes(Number(opts.seconds))
    ? Number(opts.seconds)
    : QUESTION_SECONDS;
  const teams = [
    ...new Set(
      (opts.teams ?? [])
        .map((t) => String(t).replace(/\s+/g, " ").trim().slice(0, 24))
        .filter(Boolean),
    ),
  ].slice(0, MAX_TEAMS);
  if (teams.length === 1) throw new GameError("Add at least 2 teams");
  const hostKey = randomBytes(16).toString("hex");
  const questionIds = drawQuestions(quiz, new Set(seen.filter((x) => typeof x === "string").slice(0, 500)));
  for (let attempt = 0; attempt < 10; attempt++) {
    const pin = String(randomInt(100000, 1000000));
    const state: State = {
      pin,
      quizId,
      hostKey,
      phase: "lobby",
      qIndex: -1,
      questionIds,
      questionStartedAt: 0,
      timeLimitMs: seconds * 1000,
      teams,
      pausedAt: null,
      skipped: [],
    };
    const [ok] = await kv.run([["SET", key(pin), JSON.stringify(state), "NX", "EX", TTL]]);
    if (ok) {
      await kv.run([["SET", key(pin, "h"), "1", "EX", HOST_GONE_SEC]]);
      return { pin, hostKey, questionIds };
    }
  }
  throw new GameError("Could not allocate a PIN, try again", 503);
}

export async function joinGame(pin: string, rawName: string, rawAvatar?: string, rawTeam?: string) {
  const s = await load(pin);
  const avatar = AVATARS.includes(String(rawAvatar)) ? String(rawAvatar) : AVATARS[0];
  let team: string | undefined;
  if (s.teams?.length) {
    team = s.teams.find((t) => t === rawTeam);
    if (!team) throw new GameError("Choose your team");
  }
  if (s.phase === "finished") throw new GameError("This game has ended", 409);
  const name = rawName.replace(/\s+/g, " ").trim().slice(0, 20);
  if (name.length < 2) throw new GameError("Nickname must be at least 2 characters");
  const [count] = await kv.run([["HLEN", key(pin, "p")]]);
  if (Number(count) >= MAX_PLAYERS) throw new GameError("This game is full", 409);

  const id = randomBytes(8).toString("hex");
  const [claimed] = await kv.run([["HSETNX", key(pin, "n"), name.toLowerCase(), id]]);
  if (!claimed) throw new GameError("That nickname is taken in this game", 409);
  await kv.run([
    ["HSETNX", key(pin, "p"), id, JSON.stringify({ id, name, avatar, team } satisfies Player)],
    ["EXPIRE", key(pin, "p"), TTL],
    ["EXPIRE", key(pin, "n"), TTL],
  ]);
  return { playerId: id, name };
}

/** Host control: remove a player (e.g. an unsuitable nickname). Their name becomes free again. */
export async function kickPlayer(pin: string, hostKey: string, playerId: string) {
  const s = await load(pin);
  if (s.hostKey !== hostKey) throw new GameError("Only the host can do that", 403);
  const [raw] = await kv.run([["HGET", key(pin, "p"), playerId]]);
  if (!raw) return;
  const p = JSON.parse(raw as string) as Player;
  await kv.run([
    ["HDEL", key(pin, "p"), playerId],
    ["HDEL", key(pin, "n"), p.name.toLowerCase()],
  ]);
}

/** Host control: pause or resume the running question (the timer stops while paused). */
export async function setPaused(pin: string, hostKey: string, paused: boolean) {
  const s = await load(pin);
  if (s.hostKey !== hostKey) throw new GameError("Only the host can do that", 403);
  if (s.phase !== "question") return;
  const now = Date.now();
  if (paused && !s.pausedAt) {
    if (now > s.questionStartedAt + s.timeLimitMs) return; // already over
    s.pausedAt = now;
  } else if (!paused && s.pausedAt) {
    s.questionStartedAt += now - s.pausedAt;
    s.pausedAt = null;
  } else return;
  await save(s);
}

/** Host control: drop the current question (no points) and go to the next one. */
export async function skipQuestion(pin: string, hostKey: string, qIndex: number) {
  const s = await load(pin);
  if (s.hostKey !== hostKey) throw new GameError("Only the host can do that", 403);
  if (s.qIndex !== qIndex || (s.phase !== "question" && s.phase !== "reveal")) return;
  s.skipped = [...new Set([...(s.skipped ?? []), s.qIndex])];
  s.pausedAt = null;
  if (s.qIndex + 1 >= s.questionIds.length) s.phase = "finished";
  else {
    s.qIndex += 1;
    s.phase = "question";
    s.questionStartedAt = Date.now();
  }
  await save(s);
}

function questionFor(s: State) {
  const id = s.questionIds[s.qIndex];
  return id ? getQuestion(id) ?? null : null;
}

export async function submitAnswer(pin: string, playerId: string, choice: number) {
  const s = await load(pin);
  if (s.phase !== "question") throw new GameError("Not accepting answers now", 409);
  if (s.pausedAt) throw new GameError("The game is paused", 409);
  const elapsed = Date.now() - s.questionStartedAt;
  if (elapsed > s.timeLimitMs + GRACE_MS) throw new GameError("Time is up", 409);
  const [rawPlayer] = await kv.run([["HGETALL", key(pin, "p")]]);
  if (!hashToObject(rawPlayer)[playerId]) throw new GameError("Unknown player", 403);
  const q = questionFor(s);
  if (!q || !Number.isInteger(choice) || choice < 0 || choice >= q.options.length)
    throw new GameError("Invalid choice");

  // Options are shown shuffled (seeded by the PIN), so compare in display order.
  const correct = choice === arrange(q, s.pin).answer;
  // The faster the correct answer, the more points (plus a bonus for the 3 fastest, added when scored).
  // Hard ×1.5, Extra hard ×2.
  const points = correct ? Math.round(speedPoints(elapsed, s.timeLimitMs) * POINTS_MULTIPLIER[q.difficulty]) : 0;
  const answer: Answer = { choice, correct, points, ms: Math.max(0, elapsed) };
  const aKey = key(pin, "a", s.qIndex);
  const [stored] = await kv.run([
    ["HSETNX", aKey, playerId, JSON.stringify(answer)],
    ["EXPIRE", aKey, TTL],
  ]);
  if (!stored) throw new GameError("You already answered", 409);
  // Anonymous counts for the admin page's question statistics.
  await kv
    .run([
      ["HINCRBY", STATS_KEY, `${q.id}:n`, 1],
      ["HINCRBY", STATS_KEY, `${q.id}:c`, correct ? 1 : 0],
    ])
    .catch(() => {});
  return { ok: true };
}

/** Host control: end the game now for everyone; players see the final results. */
export async function endGame(pin: string, hostKey: string) {
  const s = await load(pin);
  if (s.hostKey !== hostKey) throw new GameError("Only the host can do that", 403);
  if (s.phase === "finished") return;
  s.phase = "finished";
  s.endedEarly = true;
  await save(s);
}

/** Host control: start, reveal early, next question, finish. */
// `from` and `qIndex` are what the host screen showed when the button was pressed,
// so a double click cannot skip a question, and a question that already closed
// itself (timer / everyone answered) moves straight on.
export async function advance(pin: string, hostKey: string, from: Phase, qIndex: number) {
  const s = await load(pin);
  if (s.hostKey !== hostKey) throw new GameError("Only the host can do that", 403);
  if (s.qIndex !== qIndex) return;
  const total = s.questionIds.length;

  s.pausedAt = null;
  if (s.phase === "question" && from !== "reveal") {
    s.phase = "reveal";
  } else if (s.phase !== "finished") {
    if (s.qIndex + 1 >= total) {
      s.phase = "finished";
    } else {
      s.qIndex += 1;
      s.phase = "question";
      s.questionStartedAt = Date.now();
    }
  }
  await save(s);
}

type Loaded = { s: State; players: Player[]; answersByQ: Record<string, Answer>[]; phase: Phase; now: number };

async function loadAll(pin: string, isHostOf: (s: State) => boolean): Promise<Loaded & { isHost: boolean }> {
  const s = await load(pin);
  const now = Date.now();
  const isHost = isHostOf(s);
  const answerKeys = Array.from({ length: Math.max(0, s.qIndex + 1) }, (_, i) => key(pin, "a", i));
  const [hostAlive, rawPlayers, ...rawAnswers] = await kv.run([
    // The host's own poll keeps the heartbeat alive; everyone else just reads it.
    isHost ? ["SET", key(pin, "h"), "1", "EX", HOST_GONE_SEC] : ["GET", key(pin, "h")],
    ["HGETALL", key(pin, "p")],
    ...answerKeys.map((k) => ["HGETALL", k]),
  ]);
  // Host gone for HOST_GONE_SEC: end the game so players aren't left waiting.
  if (!hostAlive && s.phase !== "finished") {
    s.phase = "finished";
    s.endedEarly = true;
    await save(s);
  }
  const players = Object.values(hashToObject(rawPlayers)).map((v) => JSON.parse(v) as Player);
  const answersByQ = rawAnswers.map((r) =>
    Object.fromEntries(Object.entries(hashToObject(r)).map(([k, v]) => [k, JSON.parse(v) as Answer])),
  );
  const current = s.qIndex >= 0 ? answersByQ[s.qIndex] ?? {} : {};
  const answered = players.filter((p) => current[p.id]).length;
  // Lazily close the question when time runs out or everyone has answered (never while paused).
  let phase = s.phase;
  if (
    phase === "question" &&
    !s.pausedAt &&
    (now > s.questionStartedAt + s.timeLimitMs || (players.length > 0 && answered >= players.length))
  ) {
    phase = "reveal";
  }
  return { s, players, answersByQ, phase, now, isHost };
}

type QuestionScore = {
  totals: Map<string, number>;
  bonus: Map<string, number>;
  streakBonus: Map<string, number>;
  fastest: { pid: string; ms: number }[];
};

/** Scores for every counted question, plus each player's running streak of correct answers. */
function computeScores({ s, players, answersByQ, phase }: Loaded) {
  const showResults = phase === "reveal" || phase === "finished";
  const skipped = new Set(s.skipped ?? []);
  const lastCounted = showResults ? s.qIndex : s.qIndex - 1;
  const scores = new Map(players.map((p) => [p.id, 0]));
  const correctCount = new Map(players.map((p) => [p.id, 0]));
  const streak = new Map(players.map((p) => [p.id, 0]));
  const perQuestion: (QuestionScore | null)[] = [];
  for (let i = 0; i <= lastCounted; i++) {
    const qq = getQuestion(s.questionIds[i]);
    if (skipped.has(i) || !qq) {
      perQuestion.push(null);
      continue;
    }
    const mult = POINTS_MULTIPLIER[qq.difficulty];
    const answers = answersByQ[i] ?? {};
    const base = scoreQuestion(answers, mult);
    const sBonus = new Map<string, number>();
    for (const p of players) {
      const a = answers[p.id];
      if (a?.correct) {
        const st = (streak.get(p.id) ?? 0) + 1;
        streak.set(p.id, st);
        const b = Math.round(streakBonus(st) * mult);
        if (b) sBonus.set(p.id, b);
        correctCount.set(p.id, (correctCount.get(p.id) ?? 0) + 1);
      } else streak.set(p.id, 0);
      const total = (base.totals.get(p.id) ?? 0) + (sBonus.get(p.id) ?? 0);
      base.totals.set(p.id, total);
      scores.set(p.id, (scores.get(p.id) ?? 0) + total);
    }
    perQuestion.push({ ...base, streakBonus: sBonus });
  }
  return { scores, correctCount, streak, perQuestion, showResults, skipped };
}

function rankPlayers(players: Player[], scores: Map<string, number>): (RankedPlayer & { team?: string })[] {
  const ranked = players
    .map((p) => ({ id: p.id, name: p.name, avatar: p.avatar ?? AVATARS[0], team: p.team, score: scores.get(p.id) ?? 0, rank: 0 }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  ranked.forEach((p, i) => (p.rank = i > 0 && p.score === ranked[i - 1].score ? ranked[i - 1].rank : i + 1));
  return ranked;
}

/** Team score = average of its members' scores, so bigger teams don't win just by size. */
function rankTeams(teams: string[], ranked: { team?: string; score: number }[]): RankedTeam[] {
  const out = teams.map((name) => {
    const members = ranked.filter((p) => p.team === name);
    const total = members.reduce((n, p) => n + p.score, 0);
    return { name, members: members.length, score: members.length ? Math.round(total / members.length) : 0, rank: 0 };
  });
  out.sort((a, b) => b.score - a.score || b.members - a.members || a.name.localeCompare(b.name));
  out.forEach((t, i) => (t.rank = i > 0 && t.score === out[i - 1].score ? out[i - 1].rank : i + 1));
  return out;
}

/** Everything a host or player screen needs, in one read. */
export async function view(pin: string, opts: { playerId?: string; hostKey?: string }): Promise<GameView> {
  const loaded = await loadAll(pin, (s) => Boolean(opts.hostKey && opts.hostKey === s.hostKey));
  const { s, players, answersByQ, phase, now, isHost } = loaded;
  const { scores, streak, perQuestion, showResults, skipped } = computeScores(loaded);
  const current = s.qIndex >= 0 ? answersByQ[s.qIndex] ?? {} : {};
  const answeredCount = players.filter((p) => current[p.id]).length;
  const cur = showResults && s.qIndex >= 0 ? perQuestion[s.qIndex] ?? null : null;
  const names = new Map(players.map((p) => [p.id, p.name]));
  const ranked = rankPlayers(players, scores);
  const teams = s.teams?.length ? rankTeams(s.teams, ranked) : [];

  const q = questionFor(s);
  let distribution: number[] | null = null;
  if (showResults && q && s.qIndex >= 0) {
    distribution = q.options.map(() => 0);
    for (const a of Object.values(current)) distribution[a.choice] += 1;
  }

  const me = opts.playerId ? ranked.find((p) => p.id === opts.playerId) : undefined;
  const myAnswer = me ? current[me.id] : undefined;

  return {
    pin,
    quizId: s.quizId,
    phase,
    qIndex: s.qIndex,
    total: s.questionIds.length,
    questionId: q?.id ?? null,
    serverNow: now,
    questionStartedAt: s.questionStartedAt,
    timeLimitMs: s.timeLimitMs,
    pausedAt: s.pausedAt ?? null,
    skipped: skipped.has(s.qIndex),
    playerCount: players.length,
    answeredCount,
    // The host always sees everyone (to manage players); others see the top 10 when scores show.
    players: isHost || phase === "lobby" ? ranked : showResults ? ranked.slice(0, 10) : [],
    teamNames: s.teams ?? [],
    teams: showResults || phase === "lobby" ? teams : [],
    distribution,
    answer: showResults && q ? arrange(q, s.pin).answer : null,
    fastest: cur
      ? cur.fastest.map((f) => ({ name: names.get(f.pid) ?? "?", ms: f.ms, bonus: cur.bonus.get(f.pid) ?? 0 }))
      : [],
    you: me
      ? {
          id: me.id,
          name: me.name,
          avatar: me.avatar,
          team: me.team ?? null,
          teamRank: me.team ? teams.find((t) => t.name === me.team)?.rank ?? null : null,
          score: me.score,
          rank: me.rank,
          streak: streak.get(me.id) ?? 0,
          answered: Boolean(myAnswer),
          last:
            cur && myAnswer
              ? {
                  choice: myAnswer.choice,
                  correct: myAnswer.correct,
                  points: cur.totals.get(me.id) ?? 0,
                  bonus: cur.bonus.get(me.id) ?? 0,
                  streakBonus: cur.streakBonus.get(me.id) ?? 0,
                  ms: myAnswer.ms ?? null,
                }
              : null,
        }
      : null,
    isHost,
    endedEarly: Boolean(s.endedEarly),
  };
}

/** Host only: full results as CSV (opens in Excel), with a team summary when playing in teams. */
export async function exportCsv(pin: string, hostKey: string) {
  const loaded = await loadAll(pin, (s) => s.hostKey === hostKey);
  if (!loaded.isHost) throw new GameError("Only the host can do that", 403);
  const { s, players, answersByQ } = loaded;
  const { scores, correctCount, perQuestion } = computeScores({ ...loaded, phase: "finished" });
  const ranked = rankPlayers(players, scores);
  const cell = (v: unknown) => {
    const t = String(v ?? "");
    return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  };
  const rows: unknown[][] = [];
  const asked = s.questionIds.slice(0, Math.max(0, s.qIndex + 1));
  const scoredCount = perQuestion.filter((x) => x !== null).length;
  rows.push([`KOC Trivia – ${getQuiz(s.quizId)?.name.en ?? s.quizId} – PIN ${pin}`]);
  rows.push([]);
  if (s.teams?.length) {
    rows.push(["Team rank", "Team", "Players", "Team score (average)"]);
    for (const t of rankTeams(s.teams, ranked)) rows.push([t.rank, t.name, t.members, t.score]);
    rows.push([]);
  }
  rows.push([
    "Rank",
    "Player",
    ...(s.teams?.length ? ["Team"] : []),
    "Score",
    "Correct",
    ...asked.map((id, i) => `Q${i + 1} (${id})${perQuestion[i] === null ? " skipped" : ""}`),
  ]);
  for (const p of ranked) {
    rows.push([
      p.rank,
      p.name,
      ...(s.teams?.length ? [p.team ?? ""] : []),
      p.score,
      `${correctCount.get(p.id) ?? 0}/${scoredCount}`,
      ...asked.map((_, i) => {
        const a = answersByQ[i]?.[p.id];
        if (!a) return "–";
        const pts = perQuestion[i]?.totals.get(p.id) ?? 0;
        return `${"ABCD"[a.choice] ?? a.choice} ${a.correct ? "✓" : "✗"} ${pts}`;
      }),
    ]);
  }
  rows.push([]);
  rows.push(["Question", "Text"]);
  asked.forEach((id, i) => rows.push([`Q${i + 1}`, getQuestion(id)?.question.en ?? id]));
  // BOM so Excel reads Arabic names correctly.
  return "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n");
}
