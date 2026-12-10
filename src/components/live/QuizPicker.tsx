"use client";

import Link from "next/link";
import { quizLength, quizzes } from "@/lib/quizzes";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/store";

export function QuizPicker() {
  const lang = useLang();
  return (
    <section id="live" className="mx-auto max-w-6xl scroll-mt-4 px-4 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-koc-bright">{t("liveTitle", lang)}</h2>
          <p className="mt-2 max-w-2xl leading-7 text-ink">{t("liveBlurb", lang)}</p>
        </div>
        <Link href="/join" className="border-2 border-koc px-5 py-2.5 font-bold text-koc hover:bg-koc hover:text-white">
          {t("joinGame", lang)}
        </Link>
      </div>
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
