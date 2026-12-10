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
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-koc-navy via-koc to-koc-bright p-8 text-center text-white shadow-lift">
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
            ) : (
              <ul className="mt-4 flex flex-wrap gap-2">
                {game.players.map((p) => (
                  <li key={p.id} className="animate-pop rounded-full bg-koc-mist px-4 py-2 font-semibold text-koc-navy">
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
          <div className="card flex items-center gap-5 p-5 sm:gap-6">
            {game.phase === "question" ? (
              <Timer seconds={seconds} total={game.timeLimitMs / 1000} />
            ) : null}
            <div className="flex-1">
              <DifficultyBadge difficulty={q.difficulty} lang={lang} />
              <h1 className="mt-2 font-display text-2xl font-semibold leading-tight text-koc-navy sm:text-4xl">{q.question[lang]}</h1>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-koc-navy tabular-nums">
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
                  className={`flex min-h-20 items-center gap-3 rounded-2xl p-5 text-xl font-medium text-white transition duration-300 ${TILE[i].bg} ${
                    dim ? "scale-[0.98] opacity-30 grayscale" : ""
                  } ${game.phase === "reveal" && !dim ? "ring-4 ring-ok ring-offset-2" : ""}`}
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
                          <span className="font-bold text-[#9a5b00]">{["🥇", "🥈", "🥉"][i]}</span>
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
                <h2 className="mb-2 font-display text-xl font-bold text-koc-navy">📊 {t("leaderboard", lang)}</h2>
                <Leaderboard players={game.players.slice(0, 5)} lang={lang} />
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">{button}</div>
        </section>
      )}

      {game.phase === "finished" && (
        <section className="mt-8">
          {game.endedEarly && <p className="mx-auto mb-4 max-w-md rounded-full bg-koc-mist p-3 text-center text-muted">{t("endedEarly", lang)}</p>}
          <h1 className="text-center font-display text-4xl font-bold text-koc-navy">🎉 {t("podium", lang)}</h1>
          <div className="mt-8">
            <Podium players={game.players} lang={lang} />
          </div>
          <div className="mx-auto mt-10 max-w-md">
            <Leaderboard players={game.players} lang={lang} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/#live" className="btn-primary px-7 py-3 text-lg">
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
    <div className="card mx-auto mt-10 max-w-lg p-8 text-center">
      <p className="text-muted">{text}</p>
      <Link href="/" className="btn-soft mt-4">
        {t("home", lang)}
      </Link>
    </div>
  );
}
