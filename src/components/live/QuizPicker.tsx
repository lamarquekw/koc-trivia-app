"use client";

import Link from "next/link";
import { getQuiz, QUESTION_SECONDS, quizLength, standardQuizzes as quizzes } from "@/lib/quizzes";
import { categories } from "@/lib/questions";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/store";

import { HostingGames } from "./HostingGames";

export function QuizPicker() {
  const lang = useLang();
  return (
    <section id="live" className="mx-auto max-w-6xl scroll-mt-4 px-4 pt-10">
      <HostingGames />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-koc-bright">{t("liveTitle", lang)}</h2>
          <p className="mt-2 max-w-2xl leading-7 text-ink">{t("liveBlurb", lang)}</p>
        </div>
        <Link href="/join" className="border-2 border-koc px-5 py-2.5 font-bold text-koc hover:bg-koc hover:text-white">
          {t("joinGame", lang)}
        </Link>
      </div>

      <GrandChallenge />

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {quizzes.map((quiz) => (
          <li key={quiz.id} className="flex flex-col bg-koc-mist">
            <div className="flex-1 border-t-4 border-koc p-4">
              <h3 className="font-bold leading-6 text-koc">{quiz.name[lang]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{quiz.blurb[lang]}</p>
              <p className="mt-2 text-xs text-muted">
                {quizLength(quiz)} {t("questionsCount", lang)}
              </p>
            </div>
            <Link href={`/host/${quiz.id}`} className="bg-koc px-4 py-2.5 text-center text-white hover:bg-koc-dark">
              {t("hostGame", lang)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Every question in one balanced game, for a challenge between all teams. */
function GrandChallenge() {
  const lang = useLang();
  const quiz = getQuiz("all")!;
  const total = quizLength(quiz);
  // ~20 s to answer + ~15 s on the answer screen per question.
  const minutes = Math.round((total * (QUESTION_SECONDS + 15)) / 60);
  return (
    <div className="mt-6 grid gap-6 bg-koc-dark p-6 text-white md:grid-cols-[1fr_auto] md:items-center" data-testid="grand">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-white/70">{t("grandTag", lang)}</p>
        <h3 className="mt-1 font-display text-3xl">{quiz.name[lang]}</h3>
        <p className="mt-2 max-w-2xl leading-7 text-white/90">{quiz.blurb[lang]}</p>
        <ul className="mt-4 flex flex-wrap gap-2 text-sm">
          {categories.map((c) => (
            <li key={c.id} className="bg-white/15 px-3 py-1">
              {c.name[lang]} · <b className="tabular-nums">{quiz.perGroup}</b>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-white/80">
          {t("grandInfo", lang).replace("{n}", String(total)).replace("{m}", String(minutes))}
        </p>
      </div>
      <Link
        href="/host/all"
        className="bg-white px-6 py-3 text-center text-lg font-bold text-koc hover:bg-koc-mist"
      >
        {t("hostGame", lang)}
      </Link>
    </div>
  );
}
