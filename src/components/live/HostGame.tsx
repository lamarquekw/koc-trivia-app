"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { GameView } from "@/lib/game-types";
import { getQuestion } from "@/lib/questions";
import { arrange } from "@/lib/shuffle";
import { getQuiz } from "@/lib/quizzes";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/store";
import { api, hostKeyFor, useCountdown, useGame, useOrigin, useStored } from "@/lib/live-client";
import { DifficultyBadge, Leaderboard, Letter, Podium, TeamBoard, TILE, Timer } from "./LiveUI";
import { Illustration } from "../Illustration";
import { JoinQr } from "./JoinQr";

export function HostGame({ pin }: { pin: string }) {
  const lang = useLang();
  const hostKey = useStored(hostKeyFor(pin));
  const origin = useOrigin();
  const { game, error, apply, offset } = useGame(pin, hostKey ? { hostKey } : null);
  const seconds = useCountdown(game, offset);
  const [busy, setBusy] = useState(false);
  const running = Boolean(game && game.isHost && game.phase !== "finished");

  // Warn before closing or leaving the tab while players are still in the game.
  useEffect(() => {
    if (!running) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [running]);

  if (hostKey === undefined) return null;
  if (hostKey === null || (game && !game.isHost)) {
    return <Notice text={t("hostOnly", lang)} lang={lang} />;
  }
  if (!game) return <Notice text={error ?? t("loading", lang)} lang={lang} />;

  const quiz = getQuiz(game.quizId)!;
  const q = game.questionId ? getQuestion(game.questionId) : undefined;
  // Same seeded order as the server and every other screen in this game.
  const options = q ? arrange(q, pin).options : [];
  const isLast = game.qIndex + 1 >= game.total;

  const next = async () => {
    setBusy(true);
    try {
      apply(await api<GameView>(pin, { hostKey }, { action: "advance", from: game.phase, qIndex: game.qIndex }));
    } finally {
      setBusy(false);
    }
  };

  const end = async () => {
    if (!confirm(t("confirmEnd", lang))) return;
    setBusy(true);
    try {
      apply(await api<GameView>(pin, { hostKey }, { action: "end" }));
    } finally {
      setBusy(false);
    }
  };

  const control = async (body: object, ask?: string) => {
    if (ask && !confirm(ask)) return;
    setBusy(true);
    try {
      apply(await api<GameView>(pin, { hostKey }, body));
    } finally {
      setBusy(false);
    }
  };
  const kick = (p: { id: string; name: string }) =>
    control({ action: "kick", playerId: p.id }, t("confirmKick", lang).replace("{name}", p.name));

  const download = async () => {
    const res = await fetch(`/api/games/${pin}/export`, { headers: { "x-host-key": hostKey } });
    if (!res.ok) return alert((await res.json()).error ?? "Error");
    const url = URL.createObjectURL(await res.blob());
    const a = Object.assign(document.createElement("a"), { href: url, download: `koc-trivia-${pin}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  };
  const hasTeams = game.teamNames.length > 0;
  const paused = game.phase === "question" && game.pausedAt !== null;

  const nextLabel =
    game.phase === "lobby"
      ? t("start", lang)
      : game.phase === "question"
        ? t("revealNow", lang)
        : isLast
          ? t("finalResults", lang)
          : t("nextQ", lang);

  const button = game.phase !== "finished" && (
    <button
      type="button"
      onClick={next}
      disabled={busy || (game.phase === "lobby" && game.playerCount === 0)}
      className="btn-primary px-7 py-3 text-lg"
    >
      {nextLabel} <span className="inline-block rtl:rotate-180" aria-hidden>→</span>
    </button>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="card flex flex-wrap items-center justify-between gap-3 px-5 py-3">
        <div>
          <p className="font-display font-bold text-koc-navy">{quiz.name[lang]}</p>
          {game.phase !== "lobby" && game.phase !== "finished" && (
            <p className="text-sm text-muted">
              {t("questionLabel", lang)} {game.qIndex + 1} / {game.total}
            </p>
          )}
        </div>
        <p className="rounded-full bg-koc-mist px-4 py-1.5 text-sm text-muted">
          {t("gamePin", lang)} <b className="ms-1 text-lg tracking-widest text-koc-navy tabular-nums" dir="ltr">{pin}</b>
        </p>
        {error && <p className="text-sm text-bad">{t("connection", lang)}</p>}
        {game.phase !== "lobby" && game.players.length > 0 && (
          <details className="relative">
            <summary className="btn-soft cursor-pointer list-none px-4 py-2 text-sm">👥 {t("managePlayers", lang)}</summary>
            <ul className="card absolute end-0 z-20 mt-2 max-h-80 w-72 space-y-1 overflow-y-auto p-2">
              {game.players.map((p) => (
                <li key={p.id} className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-koc-mist">
                  <span aria-hidden>{p.avatar}</span>
                  <span className="flex-1 truncate">{p.name}</span>
                  <button type="button" onClick={() => kick(p)} className="rounded-full px-2 text-sm text-bad hover:bg-bad-bg">
                    {t("kick", lang)}
                  </button>
                </li>
              ))}
            </ul>
          </details>
        )}
        {game.phase !== "finished" && (
          <button
            type="button"
            onClick={end}
            disabled={busy}
            className="btn-danger px-4 py-2 text-sm"
          >
            {t("endGame", lang)}
          </button>
        )}
      </div>

      {game.phase === "lobby" && (
        <section className="mt-6 grid gap-6 md:grid-cols-[1fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#06294a] via-koc to-koc-bright p-8 text-center text-white shadow-lift">
            <p className="text-lg font-medium">📱 
              {t("scanToJoin", lang)}
            </p>
            <div className="mt-4">
              <JoinQr url={origin ? `${origin}/join?pin=${pin}` : ""} label={t("scanToJoin", lang)} />
            </div>
            <p className="mt-4 text-sm text-white/75">
              {t("joinAt", lang)} <b dir="ltr">{origin.replace(/^https?:\/\//, "")}/join</b>
            </p>
            <p className="mt-5 text-sm font-medium uppercase tracking-widest text-white/75">{t("gamePin", lang)}</p>
            <p className="mx-auto mt-1 inline-block rounded-2xl bg-white/15 px-5 py-1 font-display text-6xl font-bold tracking-[0.18em] tabular-nums ring-1 ring-white/25 sm:text-7xl" dir="ltr" data-testid="pin">
              {pin}
            </p>
          </div>
          <div className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-koc-navy">
                👥 {t("players", lang)}
                <span className="rounded-full bg-koc px-2.5 py-0.5 text-base text-white tabular-nums">{game.playerCount}</span>
              </h2>
              {button}
            </div>
            {game.players.length === 0 ? (
              <p className="mt-10 animate-pulse text-center text-lg text-muted">⏳ {t("waitingPlayers", lang)}</p>
            ) : hasTeams ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {game.teamNames.map((team) => {
                  const members = game.players.filter((p) => p.team === team);
                  return (
                    <div key={team} className="rounded-2xl bg-koc-mist p-3">
                      <p className="flex items-center justify-between font-bold text-koc-navy">
                        {team} <span className="chip bg-surface text-koc tabular-nums">{members.length}</span>
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {members.map((p) => (
                          <PlayerChip key={p.id} p={p} onKick={() => kick(p)} label={t("kick", lang)} />
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ) : (
              <ul className="mt-4 flex flex-wrap gap-2">
                {game.players.map((p) => (
                  <PlayerChip key={p.id} p={p} onKick={() => kick(p)} label={t("kick", lang)} />
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {(game.phase === "question" || game.phase === "reveal") && q && (
        <section className="mt-6">
          <div className="card flex items-center gap-5 p-5 sm:gap-6">
            {game.phase === "question" ? (
              <Timer seconds={seconds} total={game.timeLimitMs / 1000} />
            ) : null}
            <div className="flex-1">
              <DifficultyBadge difficulty={q.difficulty} lang={lang} />
              <h1 className="mt-2 font-display text-2xl font-semibold leading-tight text-koc-navy sm:text-4xl">{q.question[lang]}</h1>
            </div>
            {q.image && (
              <div className="hidden w-36 shrink-0 sm:block">
                <Illustration image={q.image} />
              </div>
            )}
            <div className="text-center">
              <p className="text-4xl font-bold text-koc-navy tabular-nums">
                {game.answeredCount}/{game.playerCount}
              </p>
              <p className="text-sm text-muted">{t("answers", lang)}</p>
            </div>
          </div>

          {paused && (
            <div className="mt-4 animate-pop rounded-2xl bg-sun-bg p-4 text-center font-display text-2xl font-bold text-sun-ink" role="status">
              ⏸ {t("paused", lang)}
            </div>
          )}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {options.map((o, i) => {
              const dim = game.phase === "reveal" && i !== game.answer;
              const count = game.distribution?.[i] ?? 0;
              return (
                <div
                  key={i}
                  className={`flex min-h-20 items-center gap-3 rounded-2xl p-5 text-xl font-medium text-white transition duration-300 ${TILE[i].bg} ${
                    dim ? "scale-[0.98] opacity-30 grayscale" : ""
                  } ${game.phase === "reveal" && !dim ? "ring-4 ring-ok ring-offset-2 ring-offset-page" : ""}`}
                >
                  <Letter i={i} />
                  <span className="flex-1">{o[lang]}</span>
                  {game.phase === "reveal" && (
                    <span className="flex items-center gap-2 font-bold tabular-nums">
                      {i === game.answer && <span aria-label={t("correctAnswer", lang)}>✓</span>}
                      {count}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {game.phase === "reveal" && (
            <div className="mt-6 grid gap-6 md:grid-cols-[1fr_360px]">
              <div className="card self-start p-5">
                <p className="font-semibold text-koc">📘 {t("explanation", lang)}</p>
                <p className="mt-1 leading-7">{q.explanation[lang]}</p>
                <p className="mt-2 text-xs text-muted">
                  {t("source", lang)}: {q.source}
                  {!q.reviewed && <> · {t("draft", lang)}</>}
                </p>
              </div>
              <div>
                {game.fastest.length > 0 && (
                  <div className="mb-4" data-testid="fastest">
                    <h2 className="mb-2 font-display text-xl font-bold text-koc-navy">⚡ {t("fastest", lang)}</h2>
                    <ol className="space-y-1">
                      {game.fastest.map((f, i) => (
                        <li key={i} className="flex items-center gap-3 rounded-2xl bg-sun-bg px-3 py-2">
                          <span className="font-bold text-sun-ink">{["🥇", "🥈", "🥉"][i]}</span>
                          <span className="flex-1 truncate font-bold">{f.name}</span>
                          <span className="tabular-nums text-muted" dir="ltr">
                            {(f.ms / 1000).toFixed(1)}s
                          </span>
                          <span className="font-bold tabular-nums text-ok">+{f.bonus}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
                {hasTeams && (
                  <div className="mb-4">
                    <h2 className="mb-2 font-display text-xl font-bold text-koc-navy">👥 {t("teamBoard", lang)}</h2>
                    <TeamBoard teams={game.teams} lang={lang} />
                  </div>
                )}
                <h2 className="mb-2 font-display text-xl font-bold text-koc-navy">📊 {t("leaderboard", lang)}</h2>
                <Leaderboard players={game.players.slice(0, 5)} lang={lang} />
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
            {game.phase === "question" && (
              <>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => control({ action: paused ? "resume" : "pause" })}
                  className="btn-soft px-5 py-3"
                >
                  {paused ? `▶ ${t("resume", lang)}` : `⏸ ${t("pause", lang)}`}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => control({ action: "skip", qIndex: game.qIndex }, t("confirmSkip", lang))}
                  className="btn-soft px-5 py-3"
                >
                  ⏭ {t("skip", lang)}
                </button>
              </>
            )}
            {!paused && button}
          </div>
        </section>
      )}

      {game.phase === "finished" && (
        <section className="mt-8">
          {game.endedEarly && <p className="mx-auto mb-4 max-w-md rounded-full bg-koc-mist p-3 text-center text-muted">{t("endedEarly", lang)}</p>}
          <h1 className="text-center font-display text-4xl font-bold text-koc-navy">🎉 {t("podium", lang)}</h1>
          <div className="mt-8">
            <Podium players={game.players} lang={lang} />
          </div>
          <div className={`mx-auto mt-10 grid gap-6 ${hasTeams ? "max-w-4xl md:grid-cols-2" : "max-w-md"}`}>
            {hasTeams && (
              <div>
                <h2 className="mb-2 font-display text-xl font-bold text-koc-navy">👥 {t("teamBoard", lang)}</h2>
                <TeamBoard teams={game.teams} lang={lang} />
              </div>
            )}
            <div>
              {hasTeams && <h2 className="mb-2 font-display text-xl font-bold text-koc-navy">📊 {t("leaderboard", lang)}</h2>}
              <Leaderboard players={game.players} lang={lang} />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={download} className="btn-soft px-6 py-3 text-lg">
              ⬇️ {t("download", lang)}
            </button>
            <Link href="/#live" className="btn-primary px-7 py-3 text-lg">
              {t("playAgain", lang)}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function PlayerChip({ p, onKick, label }: { p: { name: string; avatar: string }; onKick: () => void; label: string }) {
  return (
    <li className="group flex animate-pop items-center gap-1.5 rounded-full bg-surface py-1.5 ps-3 pe-1.5 font-semibold text-koc-navy shadow-soft">
      <span aria-hidden>{p.avatar}</span>
      {p.name}
      <button
        type="button"
        onClick={onKick}
        aria-label={`${label} ${p.name}`}
        title={label}
        className="flex size-6 items-center justify-center rounded-full text-xs text-muted hover:bg-bad-bg hover:text-bad"
      >
        ✕
      </button>
    </li>
  );
}

function Notice({ text, lang }: { text: string; lang: "en" | "ar" }) {
  return (
    <div className="card mx-auto mt-10 max-w-lg p-8 text-center">
      <p className="text-muted">{text}</p>
      <Link href="/" className="btn-soft mt-4">
        {t("home", lang)}
      </Link>
    </div>
  );
}
