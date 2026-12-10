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
import { DifficultyBadge, Leaderboard, Letter, Podium, TILE, Timer } from "./LiveUI";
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
      className="bg-koc px-6 py-3 text-lg text-white hover:bg-koc-dark disabled:opacity-40"
    >
      {nextLabel}
    </button>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-koc-line pb-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted">{quiz.name[lang]}</p>
          {game.phase !== "lobby" && game.phase !== "finished" && (
            <p className="text-sm text-muted">
              {t("questionLabel", lang)} {game.qIndex + 1} / {game.total}
            </p>
          )}
        </div>
        <p className="text-sm">
          {t("gamePin", lang)}: <b className="text-xl tracking-widest text-koc-dark tabular-nums">{pin}</b>
        </p>
        {error && <p className="text-sm text-bad">{t("connection", lang)}</p>}
        {game.phase !== "finished" && (
          <button
            type="button"
            onClick={end}
            disabled={busy}
            className="border border-bad px-4 py-2 text-sm font-bold text-bad hover:bg-bad hover:text-white disabled:opacity-40"
          >
            {t("endGame", lang)}
          </button>
        )}
      </div>

      {game.phase === "lobby" && (
        <section className="mt-6 grid gap-6 md:grid-cols-[1fr_1fr]">
          <div className="bg-koc p-8 text-center text-white">
            <p className="text-lg">
              {t("scanToJoin", lang)}
            </p>
            <div className="mt-4">
              <JoinQr url={origin ? `${origin}/join?pin=${pin}` : ""} label={t("scanToJoin", lang)} />
            </div>
            <p className="mt-4 text-sm text-white/80">
              {t("joinAt", lang)} <b dir="ltr">{origin.replace(/^https?:\/\//, "")}/join</b>
            </p>
            <p className="mt-4 text-sm uppercase tracking-widest text-white/80">{t("gamePin", lang)}</p>
            <p className="font-display text-7xl font-bold tracking-[0.2em] tabular-nums" dir="ltr" data-testid="pin">
              {pin}
            </p>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-koc">
                {t("players", lang)} <span className="tabular-nums">({game.playerCount})</span>
              </h2>
              {button}
            </div>
            {game.players.length === 0 ? (
              <p className="mt-6 animate-pulse text-muted">{t("waitingPlayers", lang)}</p>
            ) : (
              <ul className="mt-4 flex flex-wrap gap-2">
                {game.players.map((p) => (
                  <li key={p.id} className="bg-koc-mist px-3 py-1.5 font-bold text-koc-dark">
                    {p.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {(game.phase === "question" || game.phase === "reveal") && q && (
        <section className="mt-6">
          <div className="flex items-center gap-6">
            {game.phase === "question" ? (
              <Timer seconds={seconds} total={game.timeLimitMs / 1000} />
            ) : null}
            <div className="flex-1">
              <DifficultyBadge difficulty={q.difficulty} lang={lang} />
              <h1 className="mt-2 font-display text-3xl leading-tight text-koc sm:text-4xl">{q.question[lang]}</h1>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-koc-dark tabular-nums">
                {game.answeredCount}/{game.playerCount}
              </p>
              <p className="text-sm text-muted">{t("answers", lang)}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {options.map((o, i) => {
              const dim = game.phase === "reveal" && i !== game.answer;
              const count = game.distribution?.[i] ?? 0;
              return (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-5 text-xl text-white transition-opacity ${TILE[i].bg} ${
                    dim ? "opacity-35" : ""
                  }`}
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
              <div className="border-s-4 border-koc bg-koc-mist p-4">
                <p className="font-bold text-koc">{t("explanation", lang)}</p>
                <p className="mt-1 leading-7">{q.explanation[lang]}</p>
                <p className="mt-2 text-xs text-muted">
                  {t("source", lang)}: {q.source}
                  {!q.reviewed && <> · {t("draft", lang)}</>}
                </p>
              </div>
              <div>
                {game.fastest.length > 0 && (
                  <div className="mb-4" data-testid="fastest">
                    <h2 className="mb-2 font-display text-xl text-koc">⚡ {t("fastest", lang)}</h2>
                    <ol className="space-y-1">
                      {game.fastest.map((f, i) => (
                        <li key={i} className="flex items-center gap-3 bg-[#fff4e0] px-3 py-1.5">
                          <span className="font-bold text-[#8a5300]">{i + 1}</span>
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
                <h2 className="mb-2 font-display text-xl text-koc">{t("leaderboard", lang)}</h2>
                <Leaderboard players={game.players.slice(0, 5)} lang={lang} />
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">{button}</div>
        </section>
      )}

      {game.phase === "finished" && (
        <section className="mt-8">
          {game.endedEarly && <p className="mb-4 bg-koc-mist p-3 text-center text-muted">{t("endedEarly", lang)}</p>}
          <h1 className="text-center font-display text-4xl text-koc">{t("podium", lang)}</h1>
          <div className="mt-8">
            <Podium players={game.players} lang={lang} />
          </div>
          <div className="mx-auto mt-10 max-w-md">
            <Leaderboard players={game.players} lang={lang} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/#live" className="bg-koc px-6 py-3 text-white hover:bg-koc-dark">
              {t("playAgain", lang)}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function Notice({ text, lang }: { text: string; lang: "en" | "ar" }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-muted">{text}</p>
      <Link href="/" className="mt-4 inline-block text-koc underline">
        {t("home", lang)}
      </Link>
    </div>
  );
}
