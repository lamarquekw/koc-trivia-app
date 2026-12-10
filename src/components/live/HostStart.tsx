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
      <Link href="/" className="text-sm text-koc hover:underline">
        <span className="inline-block rtl:rotate-180">←</span> {t("home", lang)}
      </Link>
      <div className="mt-4 border-t-4 border-koc bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.12)]">
        <h1 className="font-display text-3xl text-koc">{quiz.name[lang]}</h1>
        <p className="mt-2 text-muted">{quiz.blurb[lang]}</p>
        <p className="mt-4 bg-koc-mist p-4 leading-7">
          {t("drawInfo", lang)
            .replace("{n}", String(quizLength(quiz)))
            .replace("{pool}", String(poolSize(quiz)))}
        </p>
        <p className="mt-3 border-s-4 border-[#c77700] bg-[#fff4e0] p-4 leading-7">⚡ {t("speedRule", lang)}</p>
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
