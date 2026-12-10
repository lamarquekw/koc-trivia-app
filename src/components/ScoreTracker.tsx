"use client";

import { questions } from "@/lib/questions";
import { resetResults, useLang, useResults } from "@/lib/store";
import { t } from "@/lib/i18n";

export function ScoreTracker({ compact = false }: { compact?: boolean }) {
  const lang = useLang();
  const results = useResults();
  const ids = new Set(questions.map((q) => q.id));
  const entries = Object.entries(results).filter(([id]) => ids.has(id));
  const answered = entries.length;
  const correct = entries.filter(([, r]) => r.correct).length;
  const total = questions.length;
  const progress = Math.round((answered / total) * 100);
  const accuracy = answered ? Math.round((correct / answered) * 100) : 0;

  return (
    <section
      aria-label={t("score", lang)}
      className="border border-koc-line bg-white p-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-koc">{t("score", lang)}</h2>
        <p className="text-2xl font-bold text-koc-dark tabular-nums" data-testid="score">
          {correct} / {total}
        </p>
      </div>

      <div className="mt-3">
        <div className="flex justify-between text-xs text-muted">
          <span>{t("progress", lang)}</span>
          <span className="tabular-nums">
            {answered} {t("of", lang)} {total} · {progress}%
          </span>
        </div>
        <div
          className="mt-1 h-2 w-full bg-koc-mist"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={answered}
        >
          <div className="h-2 bg-koc transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {!compact && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="text-muted">
            {t("accuracy", lang)}: <b className="text-ink tabular-nums">{accuracy}%</b>
            {" · "}
            <span className="text-ok">{t("correct", lang)} {correct}</span>
            {" · "}
            <span className="text-bad">{t("incorrect", lang)} {answered - correct}</span>
          </span>
          {answered > 0 && (
            <button
              type="button"
              onClick={() => confirm(t("confirmReset", lang)) && resetResults()}
              className="border border-koc px-3 py-1 text-koc hover:bg-koc hover:text-white"
            >
              {t("reset", lang)}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
