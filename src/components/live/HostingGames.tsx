"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { GameView } from "@/lib/game-types";
import { t } from "@/lib/i18n";
import { api, hostKeyFor } from "@/lib/live-client";
import { getQuiz } from "@/lib/quizzes";
import { useLang } from "@/lib/store";

const PREFIX = hostKeyFor("");

type Hosted = { pin: string; hostKey: string; game: GameView };

/** Games this device created that are still running, so the host can get back in or end them. */
export function HostingGames() {
  const lang = useLang();
  const [games, setGames] = useState<Hosted[]>([]);

  useEffect(() => {
    let cancelled = false;
    const keys = Object.keys(localStorage).filter((k) => k.startsWith(PREFIX));
    Promise.all(
      keys.map(async (k) => {
        const pin = k.slice(PREFIX.length);
        const hostKey = localStorage.getItem(k) ?? "";
        try {
          const game = await api<GameView>(pin, { hostKey });
          if (game.isHost && game.phase !== "finished") return { pin, hostKey, game };
          if (game.phase === "finished") localStorage.removeItem(k);
        } catch (e) {
          // Expired or unknown game: forget it. Network errors keep the key for next time.
          if (e instanceof Error && /not found/i.test(e.message)) localStorage.removeItem(k);
        }
        return null;
      }),
    ).then((list) => {
      if (!cancelled) setGames(list.filter((x): x is Hosted => x !== null));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (games.length === 0) return null;

  const end = async (h: Hosted) => {
    if (!confirm(t("confirmEnd", lang))) return;
    try {
      await api<GameView>(h.pin, { hostKey: h.hostKey }, { action: "end" });
    } finally {
      localStorage.removeItem(hostKeyFor(h.pin));
      setGames((gs) => gs.filter((g) => g.pin !== h.pin));
    }
  };

  return (
    <section className="mb-8 border-s-4 border-koc bg-koc-mist p-4" data-testid="hosting">
      <h2 className="font-display text-2xl text-koc">{t("hostingTitle", lang)}</h2>
      <ul className="mt-3 grid gap-2">
        {games.map((h) => (
          <li key={h.pin} className="flex flex-wrap items-center gap-3 bg-white p-3">
            <div className="flex-1">
              <p className="font-bold text-koc-dark">{getQuiz(h.game.quizId)?.name[lang] ?? h.game.quizId}</p>
              <p className="text-sm text-muted">
                {t("gamePin", lang)} <b dir="ltr" className="tabular-nums">{h.pin}</b> ·{" "}
                {h.game.phase === "lobby"
                  ? t("inLobby", lang)
                  : `${t("questionLabel", lang)} ${h.game.qIndex + 1} / ${h.game.total}`}{" "}
                · {h.game.playerCount} {t("playersN", lang)}
              </p>
            </div>
            <Link href={`/host/game/${h.pin}`} className="bg-koc px-4 py-2 text-sm font-bold text-white hover:bg-koc-dark">
              {t("resume", lang)}
            </Link>
            <button
              type="button"
              onClick={() => end(h)}
              className="border border-bad px-4 py-2 text-sm font-bold text-bad hover:bg-bad hover:text-white"
            >
              {t("endGame", lang)}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
