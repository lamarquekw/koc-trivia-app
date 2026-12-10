"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getQuiz } from "@/lib/quizzes";
import { getQuestion } from "@/lib/questions";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/store";
import { hostKeyFor } from "@/lib/live-client";

export function HostStart({ quizId }: { quizId: string }) {
  const lang = useLang();
  const router = useRouter();
  const quiz = getQuiz(quizId);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!quiz) return <p className="mx-auto max-w-3xl px-4 py-12 text-muted">{t("notFound", lang)}</p>;

  const create = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/games", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quizId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      localStorage.setItem(hostKeyFor(data.pin), data.hostKey);
      router.push(`/host/game/${data.pin}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/" className="text-sm text-koc hover:underline">
        <span className="inline-block rtl:rotate-180">←</span> {t("home", lang)}
      </Link>
      <div className="mt-4 border-t-4 border-koc bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.12)]">
        <h1 className="font-display text-3xl text-koc">{quiz.name[lang]}</h1>
        <p className="mt-2 text-muted">{quiz.blurb[lang]}</p>
        <p className="mt-1 text-sm text-muted">
          {quiz.questionIds.length} {t("questionsCount", lang)}
        </p>
        <ol className="mt-5 list-decimal space-y-1.5 ps-6 text-sm">
          {quiz.questionIds.map((id) => (
            <li key={id}>{getQuestion(id)?.question[lang]}</li>
          ))}
        </ol>
        <button
          type="button"
          onClick={create}
          disabled={busy}
          className="mt-6 bg-koc px-6 py-3 text-lg text-white hover:bg-koc-dark disabled:opacity-50"
        >
          {busy ? t("creating", lang) : t("startHosting", lang)}
        </button>
        {error && <p className="mt-3 text-bad">{error}</p>}
      </div>
    </div>
  );
}
