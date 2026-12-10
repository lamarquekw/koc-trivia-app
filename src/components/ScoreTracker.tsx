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
    <section aria-label={t("score", lang)} className="card p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display font-semibold text-muted">{t("score", lang)}</h2>
        <span className="text-2xl" aria-hidden>
          🏆
        </span>
      </div>
      <p className="mt-1 font-display text-4xl font-bold text-koc-navy tabular-nums" data-testid="score">
        {correct}
        <span className="text-xl font-medium text-muted"> / {total}</span>
      </p>

      <div className="mt-4">
        <div className="flex justify-between text-xs font-medium text-muted">
          <span>{t("progress", lang)}</span>
          <span className="tabular-nums">{progress}%</span>
        </div>
        <div
          className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-koc-mist"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={answered}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-koc-bright to-koc transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {!compact && (
        <>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <Stat label={t("accuracy", lang)} value={`${accuracy}%`} className="bg-koc-mist text-koc" />
            <Stat label={t("correct", lang)} value={correct} className="bg-ok-bg text-ok" />
            <Stat label={t("incorrect", lang)} value={answered - correct} className="bg-bad-bg text-bad" />
          </div>
          {answered > 0 && (
            <button
              type="button"
              onClick={() => confirm(t("confirmReset", lang)) && resetResults()}
              className="mt-3 w-full rounded-full py-1.5 text-sm font-medium text-muted hover:bg-koc-mist hover:text-koc"
            >
              ↺ {t("reset", lang)}
            </button>
          )}
        </>
      )}
    </section>
  );
}

function Stat({ label, value, className }: { label: string; value: string | number; className: string }) {
  return (
    <div className={`rounded-2xl px-2 py-2 ${className}`}>
      <p className="text-lg font-bold tabular-nums">{value}</p>
      <p className="text-[11px] font-medium opacity-80">{label}</p>
    </div>
  );
}
