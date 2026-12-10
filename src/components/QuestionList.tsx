"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { categories, getCategory, questions, type CategoryId } from "@/lib/questions";
import { difficultyLabel, t, typeLabel } from "@/lib/i18n";
import { startSession, useLang, useResults } from "@/lib/store";
import { MIN_QUESTIONS } from "@/lib/quizzes";
import { ScoreTracker } from "./ScoreTracker";

const difficultyStyle = {
  medium: "bg-[#fff4e0] text-[#8a5300]",
  hard: "bg-bad-bg text-bad",
  expert: "bg-[#5b0f14] text-white",
} as const;

export function QuestionList({ before }: { before?: React.ReactNode }) {
  const lang = useLang();
  const results = useResults();
  const router = useRouter();
  const left = questions.filter((q) => !results[q.id]).length;
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");

  const filtered = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return questions.filter((q) => {
      if (cat !== "all" && q.category !== cat) return false;
      if (!words.length) return true;
      const c = getCategory(q.category);
      const hay = [
        q.question.en,
        q.question.ar,
        c.name.en,
        c.name.ar,
        c.blurb.en,
        difficultyLabel[q.difficulty].en,
        difficultyLabel[q.difficulty].ar,
        typeLabel[q.type].en,
        typeLabel[q.type].ar,
        ...q.options.flatMap((o) => [o.en, o.ar]),
      ]
        .join(" ")
        .toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [query, cat]);

  return (
    <>
      {/* Blue band, like the "Kuwait Oil Company" section on kockw.com */}
      <section className="bg-koc text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[1fr_340px] md:items-center">
          <div>
            <h1 className="font-display text-3xl font-light sm:text-4xl">{t("appTitle", lang)}</h1>
            <p className="mt-3 max-w-xl leading-7 text-white/90">{t("appTagline", lang)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/#live" className="bg-white px-5 py-2.5 font-bold text-koc hover:bg-koc-mist">
                {t("hostGame", lang)}
              </Link>
              <Link href="/join" className="border-2 border-white px-5 py-2 font-bold text-white hover:bg-white/10">
                {t("joinGame", lang)}
              </Link>
            </div>
          </div>
          <div className="text-ink">
            <ScoreTracker />
          </div>
        </div>
      </section>

      {before}

      <div id="questions" className="mx-auto max-w-6xl scroll-mt-4 px-4 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold text-koc-bright">{t("practice", lang)}</h2>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted tabular-nums">
              {left} {t("remaining", lang)}
            </span>
            <button
              type="button"
              onClick={() => {
                const s = startSession(questions.map((q) => q.id), MIN_QUESTIONS);
                router.push(`/questions/${s.ids[0]}`);
              }}
              className="bg-koc px-5 py-2.5 font-bold text-white hover:bg-koc-dark"
            >
              {t("startSession", lang)}
            </button>
          </div>
        </div>

        <div className="mt-5">
          <label className="sr-only" htmlFor="search">
            {t("search", lang)}
          </label>
          <div className="flex border border-koc-line focus-within:border-koc">
            <span className="flex items-center bg-koc px-3 text-white" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </span>
            <input
              id="search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("search", lang)}
              className="w-full px-3 py-2.5 outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Categories">
          {[{ id: "all" as const, name: { en: t("all", "en"), ar: t("all", "ar") } }, ...categories].map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(c.id)}
                className={`border px-3 py-1.5 text-sm transition-colors ${
                  active ? "border-koc bg-koc text-white" : "border-koc-line bg-white text-koc hover:border-koc"
                }`}
              >
                {c.name[lang]}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {t("showing", lang)} {filtered.length} {t("of", lang)} {questions.length}
        </p>

        {filtered.length === 0 ? (
          <p className="mt-8 bg-koc-mist p-6 text-center text-muted">{t("noResults", lang)}</p>
        ) : (
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((q) => {
              const r = results[q.id];
              return (
                <li key={q.id}>
                  <Link
                    href={`/questions/${q.id}`}
                    className="group flex h-full flex-col border-t-4 border-koc bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)] transition-shadow hover:shadow-[0_4px_14px_rgba(0,96,169,0.25)]"
                  >
                    <div className="flex flex-1 flex-col p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-muted">
                        {getCategory(q.category).name[lang]}
                      </p>
                      <h3 className="mt-2 flex-1 leading-6 text-koc group-hover:underline">{q.question[lang]}</h3>
                      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                        <span className={`px-2 py-0.5 ${difficultyStyle[q.difficulty]}`}>
                          {difficultyLabel[q.difficulty][lang]}
                        </span>
                        <span className="bg-koc-mist px-2 py-0.5 text-ink">{typeLabel[q.type][lang]}</span>
                        {r && (
                          <span className={`ms-auto font-bold ${r.correct ? "text-ok" : "text-bad"}`}>
                            {r.correct ? "✓ " + t("correct", lang) : "✗ " + t("incorrect", lang)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
