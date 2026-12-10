"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { getCategory, questions } from "@/lib/questions";
import { categoryStyle } from "@/lib/category-style";
import { seededRandom } from "@/lib/shuffle";
import { t } from "@/lib/i18n";
import { useLang, useResults } from "@/lib/store";

// Today's date in Kuwait (UTC+3), so everyone gets the same question on the same day.
const kuwaitDate = () => new Date(Date.now() + 3 * 3600_000).toISOString().slice(0, 10);
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

export function dailyQuestionId(date: string) {
  return questions[Math.floor(seededRandom(`daily:${date}`)() * questions.length)].id;
}

/** One question a day on the home page, the same for everyone. */
export function DailyQuestion() {
  const lang = useLang();
  const results = useResults();
  const date = useSyncExternalStore(subscribe, kuwaitDate, () => null);
  if (!date) return null;
  const q = questions.find((x) => x.id === dailyQuestionId(date))!;
  const done = results[q.id];
  const cs = categoryStyle[q.category];
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12" data-testid="daily">
      <div className="card flex flex-col gap-5 overflow-hidden p-6 sm:flex-row sm:items-center">
        <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-sun to-[#e07b00] text-white shadow-soft">
          <span className="text-2xl" aria-hidden>
            📅
          </span>
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-sun-ink">
            {t("dailyTitle", lang)} ·{" "}
            <span className="font-medium text-muted" dir="ltr">
              {new Date(`${date}T12:00:00Z`).toLocaleDateString(lang === "ar" ? "ar-KW" : "en-GB", {
                day: "numeric",
                month: "long",
              })}
            </span>
          </p>
          <p className="mt-1 font-display text-lg font-semibold leading-7 text-koc-navy">{q.question[lang]}</p>
          <p className={`mt-1 text-xs font-semibold ${cs.text}`}>
            {cs.icon} {getCategory(q.category).name[lang]}
          </p>
        </div>
        {done ? (
          <span className={`chip px-4 py-2 text-sm ${done.correct ? "bg-ok-bg text-ok" : "bg-bad-bg text-bad"}`}>
            {done.correct ? `✓ ${t("dailyDone", lang)}` : `✗ ${t("dailyMissed", lang)}`}
          </span>
        ) : (
          <Link href={`/questions/${q.id}`} className="btn-primary px-6 py-3">
            {t("dailyGo", lang)}
          </Link>
        )}
      </div>
    </section>
  );
}
