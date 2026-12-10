"use client";

import type { RankedPlayer } from "@/lib/game-types";
import type { Difficulty, Lang } from "@/lib/questions";
import { POINTS_MULTIPLIER } from "@/lib/quizzes";
import { difficultyLabel, t } from "@/lib/i18n";

// Answer colours drawn from the KOC palette (blue, teal, amber, crimson), lettered A–D.
export const TILE = [
  { bg: "bg-[#0060a9]", ring: "ring-[#0060a9]", letter: "A" },
  { bg: "bg-[#00838f]", ring: "ring-[#00838f]", letter: "B" },
  { bg: "bg-[#c77700]", ring: "ring-[#c77700]", letter: "C" },
  { bg: "bg-[#a4262c]", ring: "ring-[#a4262c]", letter: "D" },
];

export function Letter({ i }: { i: number }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-lg font-bold">
      {TILE[i].letter}
    </span>
  );
}

export function Timer({ seconds, total }: { seconds: number | null; total: number }) {
  const pct = seconds === null ? 100 : (seconds / total) * 100;
  return (
    <div
      className="relative flex size-20 items-center justify-center rounded-full text-2xl font-bold text-koc-dark tabular-nums"
      style={{ background: `conic-gradient(#0060a9 ${pct}%, #e6e7e8 0)` }}
      role="timer"
      aria-live="off"
    >
      <span className="flex size-16 items-center justify-center rounded-full bg-white">{seconds ?? "–"}</span>
    </div>
  );
}

export function Leaderboard({ players, lang, highlight }: { players: RankedPlayer[]; lang: Lang; highlight?: string }) {
  return (
    <ol className="divide-y divide-koc-line border border-koc-line bg-white">
      {players.map((p) => (
        <li
          key={p.id}
          className={`flex items-center gap-3 px-4 py-2.5 ${p.id === highlight ? "bg-[#e8f1f9] font-bold" : ""}`}
        >
          <span className="w-7 text-center font-bold text-koc tabular-nums">{p.rank}</span>
          <span className="flex-1 truncate">{p.name}</span>
          <span className="tabular-nums">
            {p.score.toLocaleString(lang === "ar" ? "ar-KW" : "en-US")}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Podium({ players, lang }: { players: RankedPlayer[]; lang: Lang }) {
  const top = players.slice(0, 3);
  const order = [top[1], top[0], top[2]]; // 2nd, 1st, 3rd
  const heights = ["h-28", "h-40", "h-20"];
  const medals = ["#9aa4ad", "#c9a227", "#b0703a"];
  return (
    <div className="flex items-end justify-center gap-3" aria-label={t("podium", lang)}>
      {order.map((p, i) =>
        p ? (
          <div key={p.id} className="flex w-32 flex-col items-center">
            <span className="mb-2 max-w-full truncate text-lg font-bold text-koc-dark">{p.name}</span>
            <span className="mb-2 text-sm tabular-nums text-muted">{p.score}</span>
            <div
              className={`flex w-full items-start justify-center pt-3 text-3xl font-bold text-white ${heights[i]}`}
              style={{ background: medals[i] }}
            >
              {p.rank}
            </div>
          </div>
        ) : (
          <div key={i} className="w-32" />
        ),
      )}
    </div>
  );
}

/** Difficulty and its points multiplier, e.g. "Extra hard · ×2 points". */
export function DifficultyBadge({ difficulty, lang }: { difficulty: Difficulty; lang: Lang }) {
  const mult = POINTS_MULTIPLIER[difficulty];
  const style = {
    medium: "bg-[#fff4e0] text-[#8a5300]",
    hard: "bg-bad-bg text-bad",
    expert: "bg-[#5b0f14] text-white",
  }[difficulty];
  return (
    <span className={`inline-block px-2.5 py-1 text-sm font-bold ${style}`} data-testid="difficulty">
      {difficultyLabel[difficulty][lang]}
      {mult > 1 && (
        <>
          {" · "}
          <span dir="ltr">×{mult}</span> {t("points", lang)}
        </>
      )}
    </span>
  );
}
