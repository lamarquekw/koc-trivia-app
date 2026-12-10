"use client";

import Link from "next/link";
import { useState } from "react";
import { getCategory, getQuestion, questions } from "@/lib/questions";
import { difficultyLabel, t, typeLabel } from "@/lib/i18n";
import { recordResult, useLang, useResults } from "@/lib/store";
import { ScoreTracker } from "./ScoreTracker";

export function QuestionDetail({ id }: { id: string }) {
  const lang = useLang();
  const results = useResults();
  const q = getQuestion(id);
  const [choice, setChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!q) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-muted">{t("notFound", lang)}</p>
        <Link href="/#questions" className="mt-4 inline-block text-koc underline">
          {t("back", lang)}
        </Link>
      </div>
    );
  }

  const index = questions.indexOf(q);
  const nextQ = questions[(index + 1) % questions.length];
  const isCorrect = submitted && choice === q.answer;
  const previous = results[q.id];

  const submit = () => {
    if (choice === null) return;
    setSubmitted(true);
    recordResult(q.id, choice, choice === q.answer);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/#questions" className="text-sm text-koc hover:underline">
        <span className="inline-block rtl:rotate-180">←</span> {t("back", lang)}
      </Link>

      <div className="mt-4 grid gap-6 md:grid-cols-[1fr_300px]">
        <article className="border-t-4 border-koc bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.12)] sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold uppercase tracking-wide text-muted">{getCategory(q.category).name[lang]}</span>
            <span className="text-koc-line">|</span>
            <span className="bg-koc-mist px-2 py-0.5">{difficultyLabel[q.difficulty][lang]}</span>
            <span className="bg-koc-mist px-2 py-0.5">{typeLabel[q.type][lang]}</span>
            <span className="ms-auto text-muted">
              {t("questionLabel", lang)} {index + 1} / {questions.length}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl leading-9 text-koc">{q.question[lang]}</h1>

          <fieldset className="mt-6 space-y-3" disabled={submitted}>
            <legend className="sr-only">{q.question[lang]}</legend>
            {q.options.map((opt, i) => {
              const picked = choice === i;
              let style = picked ? "border-koc bg-[#e8f1f9]" : "border-koc-line hover:border-koc";
              if (submitted && i === q.answer) style = "border-ok bg-ok-bg";
              else if (submitted && picked) style = "border-bad bg-bad-bg";
              return (
                <label
                  key={i}
                  className={`flex cursor-pointer items-center gap-3 border-2 px-4 py-3 transition-colors ${style}`}
                >
                  <input
                    type="radio"
                    name="answer"
                    className="size-4 accent-koc"
                    checked={picked}
                    onChange={() => setChoice(i)}
                  />
                  <span className="flex-1">{opt[lang]}</span>
                  {submitted && i === q.answer && <span className="font-bold text-ok">✓</span>}
                  {submitted && picked && i !== q.answer && <span className="font-bold text-bad">✗</span>}
                </label>
              );
            })}
          </fieldset>

          {!submitted ? (
            <button
              type="button"
              onClick={submit}
              disabled={choice === null}
              className="mt-6 bg-koc px-6 py-2.5 text-white hover:bg-koc-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t("submit", lang)}
            </button>
          ) : (
            <div className="mt-6" role="status">
              <div className={`p-4 ${isCorrect ? "bg-ok-bg text-ok" : "bg-bad-bg text-bad"}`}>
                <p className="font-bold">{isCorrect ? t("wellDone", lang) : t("notQuite", lang)}</p>
                {!isCorrect && (
                  <p className="mt-1 text-ink">
                    {t("correctAnswer", lang)}: <b>{q.options[q.answer][lang]}</b>
                  </p>
                )}
              </div>
              <div className="mt-4 border-s-4 border-koc bg-koc-mist p-4">
                <p className="font-bold text-koc">{t("explanation", lang)}</p>
                <p className="mt-1 leading-7">{q.explanation[lang]}</p>
                <p className="mt-3 text-xs text-muted">
                  {t("source", lang)}: {q.source}
                  {!q.reviewed && <> · {t("draft", lang)}</>}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setChoice(null);
                  }}
                  className="border border-koc px-5 py-2 text-koc hover:bg-koc hover:text-white"
                >
                  {t("tryAgain", lang)}
                </button>
                <Link href={`/questions/${nextQ.id}`} className="bg-koc px-5 py-2 text-white hover:bg-koc-dark">
                  {t("next", lang)} <span className="inline-block rtl:rotate-180">→</span>
                </Link>
              </div>
            </div>
          )}

          {!submitted && previous && (
            <p className={`mt-4 text-sm ${previous.correct ? "text-ok" : "text-bad"}`}>
              {t("answered", lang)}: {previous.correct ? t("correct", lang) : t("incorrect", lang)}
            </p>
          )}
        </article>

        <aside>
          <ScoreTracker />
        </aside>
      </div>
    </div>
  );
}
