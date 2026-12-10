"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getCategory, getQuestion, questions } from "@/lib/questions";
import { difficultyLabel, t, typeLabel } from "@/lib/i18n";
import { arrange } from "@/lib/shuffle";
import { MIN_QUESTIONS } from "@/lib/quizzes";
import { randomUnanswered, recordResult, startSession, useLang, useResults, useSession } from "@/lib/store";

const allIds = questions.map((q) => q.id);
import { ScoreTracker } from "./ScoreTracker";

export function QuestionDetail({ id }: { id: string }) {
  const lang = useLang();
  const results = useResults();
  const session = useSession();
  const router = useRouter();
  const q = getQuestion(id);
  const [allSeen, setAllSeen] = useState(false);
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
  // Options are shuffled per session, so the right answer isn't always first.
  const { options, answer } = arrange(q, session?.seed ?? "practice");
  const isCorrect = submitted && choice === answer;
  const previous = results[q.id];
  const pos = session ? session.ids.indexOf(q.id) : -1;
  const inSession = pos >= 0;
  const lastInSession = inSession && pos === session!.ids.length - 1;
  const sessionCorrect = inSession ? session!.ids.filter((sid) => results[sid]?.correct).length : 0;

  const submit = () => {
    if (choice === null) return;
    setSubmitted(true);
    recordResult(q.id, choice, choice === answer);
  };

  const goNext = () => {
    if (inSession && !lastInSession) return router.push(`/questions/${session!.ids[pos + 1]}`);
    const nextId = randomUnanswered(allIds, q.id);
    if (nextId) router.push(`/questions/${nextId}`);
    else setAllSeen(true);
  };

  const newSession = () => {
    const s = startSession(allIds, MIN_QUESTIONS);
    router.push(`/questions/${s.ids[0]}`);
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
              {inSession ? (
                <>
                  {t("sessionLabel", lang)} {pos + 1} / {session!.ids.length}
                </>
              ) : (
                <>
                  {t("questionLabel", lang)} {index + 1} / {questions.length}
                </>
              )}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl leading-9 text-koc">{q.question[lang]}</h1>

          <fieldset className="mt-6 space-y-3" disabled={submitted}>
            <legend className="sr-only">{q.question[lang]}</legend>
            {options.map((opt, i) => {
              const picked = choice === i;
              let style = picked ? "border-koc bg-[#e8f1f9]" : "border-koc-line hover:border-koc";
              if (submitted && i === answer) style = "border-ok bg-ok-bg";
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
                  {submitted && i === answer && <span className="font-bold text-ok">✓</span>}
                  {submitted && picked && i !== answer && <span className="font-bold text-bad">✗</span>}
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
                    {t("correctAnswer", lang)}: <b>{options[answer][lang]}</b>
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
              {lastInSession ? (
                <div className="mt-5 bg-koc p-5 text-white" data-testid="session-done">
                  <p className="font-display text-2xl">{t("sessionDone", lang)}</p>
                  <p className="mt-1">
                    {t("sessionScore", lang)
                      .replace("{c}", String(sessionCorrect))
                      .replace("{n}", String(session!.ids.length))}
                  </p>
                  <button
                    type="button"
                    onClick={newSession}
                    className="mt-4 bg-white px-5 py-2 font-bold text-koc hover:bg-koc-mist"
                  >
                    {t("newSession", lang)}
                  </button>
                </div>
              ) : (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={goNext} className="bg-koc px-5 py-2 text-white hover:bg-koc-dark">
                    {t("next", lang)} <span className="inline-block rtl:rotate-180">→</span>
                  </button>
                  {allSeen && <p className="text-sm text-muted">{t("allSeen", lang)}</p>}
                </div>
              )}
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
