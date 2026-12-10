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
import { categoryStyle, difficultyStyle } from "@/lib/category-style";
import { ScoreTracker } from "./ScoreTracker";
import { Illustration } from "./Illustration";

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
    // Anonymous count for the review page's question statistics.
    fetch("/api/stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: q.id, correct: choice === answer }),
    }).catch(() => {});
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

  const cs = categoryStyle[q.category];
  const progressPct = inSession ? ((pos + (submitted ? 1 : 0)) / session!.ids.length) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/#questions" className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-koc hover:bg-koc-mist">
        <span className="inline-block rtl:rotate-180">←</span> {t("back", lang)}
      </Link>

      <div className="mt-3 grid gap-6 md:grid-cols-[1fr_300px]">
        <article className="card animate-rise p-5 sm:p-8">
          {inSession && (
            <div className="mb-5">
              <div className="flex justify-between text-xs font-semibold text-muted">
                <span>{t("sessionLabel", lang)}</span>
                <span className="tabular-nums">
                  {pos + 1} / {session!.ids.length}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-koc-mist">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-koc-bright to-koc transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className={`chip ${cs.tint} ${cs.text} py-1`}>
              <span aria-hidden>{cs.icon}</span> {getCategory(q.category).name[lang]}
            </span>
            <span className={`chip ${difficultyStyle[q.difficulty]} py-1`}>{difficultyLabel[q.difficulty][lang]}</span>
            <span className="chip bg-koc-mist py-1 text-muted">{typeLabel[q.type][lang]}</span>
            {!inSession && (
              <span className="ms-auto text-xs text-muted tabular-nums">
                {t("questionLabel", lang)} {index + 1} / {questions.length}
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-2xl font-semibold leading-10 text-koc-navy sm:text-[1.75rem]">{q.question[lang]}</h1>

          {q.image && (
            <div className="mx-auto mt-5 max-w-56">
              <Illustration image={q.image} />
            </div>
          )}

          <fieldset className="mt-6 grid gap-3" disabled={submitted}>
            <legend className="sr-only">{q.question[lang]}</legend>
            {options.map((opt, i) => {
              const picked = choice === i;
              let style = picked
                ? "bg-koc-mist ring-2 ring-koc-bright"
                : "bg-surface ring-1 ring-koc-line hover:ring-koc-bright/60 hover:bg-koc-mist/50";
              let badge = picked ? "bg-koc text-white" : "bg-koc-mist text-koc";
              if (submitted && i === answer) {
                style = "bg-ok-bg ring-2 ring-ok";
                badge = "bg-ok text-white";
              } else if (submitted && picked) {
                style = "bg-bad-bg ring-2 ring-bad";
                badge = "bg-bad text-white";
              } else if (submitted) style = "bg-surface ring-1 ring-koc-line opacity-60";
              return (
                <label
                  key={i}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3.5 transition ${style} ${submitted ? "cursor-default" : "active:scale-[0.99]"}`}
                >
                  <input
                    type="radio"
                    name="answer"
                    className="sr-only"
                    checked={picked}
                    onChange={() => setChoice(i)}
                  />
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl font-bold transition ${badge}`}>
                    {submitted && i === answer ? "✓" : submitted && picked ? "✗" : "ABCD"[i]}
                  </span>
                  <span className="flex-1 font-medium">{opt[lang]}</span>
                </label>
              );
            })}
          </fieldset>

          {!submitted ? (
            <button type="button" onClick={submit} disabled={choice === null} className="btn-primary mt-6 px-8 py-3 text-base">
              {t("submit", lang)}
            </button>
          ) : (
            <div className="mt-6 animate-rise" role="status">
              <div className={`flex items-start gap-3 rounded-2xl p-4 ${isCorrect ? "bg-ok-bg text-ok" : "bg-bad-bg text-bad"}`}>
                <span className="animate-pop text-3xl" aria-hidden>
                  {isCorrect ? "🎉" : "💡"}
                </span>
                <div>
                  <p className="text-lg font-bold">{isCorrect ? t("wellDone", lang) : t("notQuite", lang)}</p>
                  {!isCorrect && (
                    <p className="mt-0.5 text-ink">
                      {t("correctAnswer", lang)}: <b>{options[answer][lang]}</b>
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-3 rounded-2xl bg-koc-mist p-4">
                <p className="font-semibold text-koc">📘 {t("explanation", lang)}</p>
                <p className="mt-1 leading-7">{q.explanation[lang]}</p>
                <p className="mt-3 text-xs text-muted">
                  {t("source", lang)}: {q.source}
                  {!q.reviewed && <> · {t("draft", lang)}</>}
                </p>
              </div>
              {lastInSession ? (
                <div
                  className="mt-5 animate-pop rounded-3xl bg-gradient-to-br from-[#06294a] to-koc p-6 text-center text-white"
                  data-testid="session-done"
                >
                  <p className="text-5xl" aria-hidden>
                    {sessionCorrect / session!.ids.length >= 0.7 ? "🏆" : sessionCorrect / session!.ids.length >= 0.4 ? "👏" : "💪"}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold">{t("sessionDone", lang)}</p>
                  <p className="mt-1 text-white/85">
                    {t("sessionScore", lang)
                      .replace("{c}", String(sessionCorrect))
                      .replace("{n}", String(session!.ids.length))}
                  </p>
                  <button type="button" onClick={newSession} className="btn-white mt-5 px-6 py-3">
                    {t("newSession", lang)}
                  </button>
                </div>
              ) : (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={goNext} className="btn-primary px-7 py-3">
                    {t("next", lang)} <span className="inline-block rtl:rotate-180">→</span>
                  </button>
                  {allSeen && <p className="text-sm text-muted">{t("allSeen", lang)}</p>}
                </div>
              )}
            </div>
          )}

          {!submitted && previous && (
            <p className={`mt-4 text-sm font-medium ${previous.correct ? "text-ok" : "text-bad"}`}>
              {t("answered", lang)}: {previous.correct ? t("correct", lang) : t("incorrect", lang)}
            </p>
          )}
        </article>

        <aside className="md:sticky md:top-24 md:self-start">
          <ScoreTracker />
        </aside>
      </div>
    </div>
  );
}
