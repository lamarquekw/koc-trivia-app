"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getQuiz, poolSize, quizLength } from "@/lib/quizzes";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/store";
import { hostKeyFor } from "@/lib/live-client";

// Questions this device has already hosted, so new games draw fresh ones first.
const SEEN_KEY = "koc-live:seen";
const readSeen = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(SEEN_KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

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
      const seen = readSeen();
      const res = await fetch("/api/games", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quizId, seen }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      localStorage.setItem(hostKeyFor(data.pin), data.hostKey);
      // Most recent last; keep the list bounded.
      const next = [...seen.filter((id) => !data.questionIds.includes(id)), ...data.questionIds].slice(-300);
      localStorage.setItem(SEEN_KEY, JSON.stringify(next));
      router.push(`/host/game/${data.pin}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/" className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-koc hover:bg-koc-mist">
        <span className="inline-block rtl:rotate-180">←</span> {t("home", lang)}
      </Link>
      <div className="card mt-3 animate-rise p-6 sm:p-8">
        <p className="text-5xl" aria-hidden>
          🎮
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-koc-navy">{quiz.name[lang]}</h1>
        <p className="mt-2 text-muted">{quiz.blurb[lang]}</p>
        <p className="mt-5 rounded-2xl bg-koc-mist p-4 leading-7">🎲 
          {t("drawInfo", lang)
            .replace("{n}", String(quizLength(quiz)))
            .replace("{pool}", String(poolSize(quiz)))}
        </p>
        <p className="mt-3 rounded-2xl bg-sun-bg p-4 leading-7">⚡ {t("speedRule", lang)}</p>
        <button
          type="button"
          onClick={create}
          disabled={busy}
          className="btn-primary mt-6 w-full px-8 py-3.5 text-lg sm:w-auto"
        >
          {busy ? t("creating", lang) : t("startHosting", lang)}
        </button>
        {error && <p className="mt-3 rounded-2xl bg-bad-bg px-4 py-2.5 text-bad">{error}</p>}
      </div>
    </div>
  );
}
