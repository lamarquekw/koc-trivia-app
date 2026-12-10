"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, getCategory, questions, type CategoryId } from "@/lib/questions";
import { categoryStyle, difficultyStyle } from "@/lib/category-style";
import { difficultyLabel } from "@/lib/i18n";
import { useLang } from "@/lib/store";
import type { Lang } from "@/lib/questions";
import { Illustration } from "./Illustration";

type Status = "pending" | "approved" | "changes";
type Review = { status: Status; note: string; by: string; at: number };
type Data = { reviews: Record<string, Review>; stats: Record<string, { answered: number; correct: number }> };

const L = {
  title: { en: "Question review", ar: "مراجعة الأسئلة" },
  intro: {
    en: "For KOC reviewers: check each question, approve it or ask for changes. Statistics show how many people answered each question and how many got it right, from live games and practice.",
    ar: "لمراجعي الشركة: راجع كل سؤال ووافق عليه أو اطلب تعديله. توضح الإحصاءات عدد من أجابوا على كل سؤال وعدد الإجابات الصحيحة من الألعاب المباشرة والتدريب.",
  },
  password: { en: "Admin password", ar: "كلمة مرور المسؤول" },
  enter: { en: "Open", ar: "دخول" },
  yourName: { en: "Your name (saved with reviews)", ar: "اسمك (يُحفظ مع المراجعات)" },
  pending: { en: "Pending", ar: "بانتظار المراجعة" },
  approved: { en: "Approved", ar: "معتمد" },
  changes: { en: "Needs changes", ar: "يحتاج تعديل" },
  all: { en: "All", ar: "الكل" },
  sortHard: { en: "Most missed first", ar: "الأكثر خطأً أولاً" },
  sortId: { en: "By number", ar: "حسب الرقم" },
  answered: { en: "answered", ar: "إجابة" },
  rightPct: { en: "right", ar: "صحيحة" },
  noData: { en: "No answers yet", ar: "لا توجد إجابات بعد" },
  note: { en: "Note or corrected wording", ar: "ملاحظة أو الصياغة المصححة" },
  save: { en: "Save", ar: "حفظ" },
  saved: { en: "Saved", ar: "تم الحفظ" },
  by: { en: "by", ar: "بواسطة" },
  answer: { en: "Answer", ar: "الإجابة" },
  source: { en: "Source", ar: "المصدر" },
  logout: { en: "Lock", ar: "قفل" },
  progress: { en: "reviewed", ar: "تمت مراجعتها" },
} satisfies Record<string, Record<Lang, string>>;

const PW_KEY = "koc-admin:key";
const BY_KEY = "koc-admin:by";

export function AdminReview() {
  const lang = useLang();
  const tr = (k: keyof typeof L) => L[k][lang];
  const [pw, setPw] = useState("");
  const [key, setKey] = useState<string | null>(null);
  const [by, setBy] = useState("");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status | "all">("all");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [sort, setSort] = useState<"id" | "hard">("hard");

  const load = async (k: string) => {
    setError(null);
    const res = await fetch("/api/admin", { headers: { "x-admin-key": k }, cache: "no-store" });
    const body = await res.json();
    if (!res.ok) {
      setError(body.error ?? "Error");
      if (res.status === 401) sessionStorage.removeItem(PW_KEY);
      setKey(null);
      return;
    }
    sessionStorage.setItem(PW_KEY, k);
    setKey(k);
    setData(body);
  };

  useEffect(() => {
    const k = sessionStorage.getItem(PW_KEY);
    const b = localStorage.getItem(BY_KEY) ?? "";
    // Restore a session opened earlier in this tab.
    queueMicrotask(() => {
      setBy(b);
      if (k) load(k);
    });
  }, []);

  const list = useMemo(() => {
    if (!data) return [];
    const pct = (id: string) => {
      const s = data.stats[id];
      return s?.answered ? s.correct / s.answered : 2; // unanswered last
    };
    return questions
      .filter((q) => cat === "all" || q.category === cat)
      .filter((q) => status === "all" || (data.reviews[q.id]?.status ?? "pending") === status)
      .sort((a, b) => (sort === "hard" ? pct(a.id) - pct(b.id) : 0));
  }, [data, cat, status, sort]);

  if (!key || !data) {
    return (
      <form
        className="card mx-auto mt-12 max-w-sm p-7"
        onSubmit={(e) => {
          e.preventDefault();
          load(pw);
        }}
      >
        <p className="text-center text-5xl" aria-hidden>
          🔐
        </p>
        <h1 className="mt-2 text-center font-display text-2xl font-bold text-koc-navy">{tr("title")}</h1>
        <label className="mt-6 block text-sm font-medium text-muted" htmlFor="pw">
          {tr("password")}
        </label>
        <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} className="field mt-1.5" required />
        <button type="submit" className="btn-primary mt-5 w-full py-3">
          {tr("enter")}
        </button>
        {error && <p className="mt-3 rounded-2xl bg-bad-bg px-4 py-2.5 text-sm text-bad">{error}</p>}
      </form>
    );
  }

  const reviewedCount = questions.filter((q) => (data.reviews[q.id]?.status ?? "pending") !== "pending").length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-koc-navy">🔎 {tr("title")}</h1>
          <p className="mt-2 max-w-2xl leading-7 text-muted">{tr("intro")}</p>
        </div>
        <button
          type="button"
          className="btn-soft"
          onClick={() => {
            sessionStorage.removeItem(PW_KEY);
            setKey(null);
            setData(null);
          }}
        >
          🔒 {tr("logout")}
        </button>
      </div>

      <div className="card mt-6 grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <label className="text-sm font-medium text-muted" htmlFor="by">
            {tr("yourName")}
          </label>
          <input
            id="by"
            value={by}
            onChange={(e) => {
              setBy(e.target.value);
              localStorage.setItem(BY_KEY, e.target.value);
            }}
            className="field mt-1.5"
          />
        </div>
        <p className="font-display text-lg font-bold text-koc-navy tabular-nums">
          {reviewedCount} / {questions.length} {tr("progress")}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(["all", "pending", "approved", "changes"] as const).map((s) => (
          <Pill key={s} active={status === s} onClick={() => setStatus(s)}>
            {tr(s)}
          </Pill>
        ))}
        <span className="mx-1 w-px bg-koc-line" />
        <Pill active={cat === "all"} onClick={() => setCat("all")}>
          {tr("all")}
        </Pill>
        {categories.map((c) => (
          <Pill key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
            {categoryStyle[c.id].icon} {c.name[lang]}
          </Pill>
        ))}
        <span className="mx-1 w-px bg-koc-line" />
        <Pill active={sort === "hard"} onClick={() => setSort("hard")}>
          📉 {tr("sortHard")}
        </Pill>
        <Pill active={sort === "id"} onClick={() => setSort("id")}>
          {tr("sortId")}
        </Pill>
      </div>

      <ul className="mt-5 grid gap-4">
        {list.map((q) => (
          <ReviewCard
            key={q.id}
            id={q.id}
            lang={lang}
            review={data.reviews[q.id]}
            stat={data.stats[q.id]}
            tr={tr}
            onSave={async (st, note) => {
              const res = await fetch("/api/admin", {
                method: "POST",
                headers: { "Content-Type": "application/json", "x-admin-key": key },
                body: JSON.stringify({ id: q.id, status: st, note, by }),
              });
              const body = await res.json();
              if (!res.ok) throw new Error(body.error ?? "Error");
              setData((d) => (d ? { ...d, reviews: { ...d.reviews, [q.id]: body } } : d));
            }}
          />
        ))}
      </ul>
    </div>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
        active ? "bg-koc text-white shadow-soft" : "bg-surface text-ink ring-1 ring-koc-line hover:ring-koc"
      }`}
    >
      {children}
    </button>
  );
}

function ReviewCard({
  id,
  lang,
  review,
  stat,
  tr,
  onSave,
}: {
  id: string;
  lang: Lang;
  review?: Review;
  stat?: { answered: number; correct: number };
  tr: (k: keyof typeof L) => string;
  onSave: (status: Status, note: string) => Promise<void>;
}) {
  const q = questions.find((x) => x.id === id)!;
  const [st, setSt] = useState<Status>(review?.status ?? "pending");
  const [note, setNote] = useState(review?.note ?? "");
  const [msg, setMsg] = useState<string | null>(null);
  const cs = categoryStyle[q.category];
  const pct = stat?.answered ? Math.round((stat.correct / stat.answered) * 100) : null;
  const statusStyle = { pending: "bg-koc-mist text-muted", approved: "bg-ok-bg text-ok", changes: "bg-sun-bg text-sun-ink" };

  return (
    <li className="card p-5" data-testid="review-card">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip bg-koc-mist text-koc-navy">#{q.id}</span>
        <span className={`chip ${cs.tint} ${cs.text}`}>
          {cs.icon} {getCategory(q.category).name[lang]}
        </span>
        <span className={`chip ${difficultyStyle[q.difficulty]}`}>{difficultyLabel[q.difficulty][lang]}</span>
        <span className={`chip ${statusStyle[review?.status ?? "pending"]}`}>{tr(review?.status ?? "pending")}</span>
        <span className="ms-auto text-sm text-muted tabular-nums">
          {pct === null ? (
            tr("noData")
          ) : (
            <>
              {stat!.answered} {tr("answered")} ·{" "}
              <b className={pct < 40 ? "text-bad" : pct < 70 ? "text-sun-ink" : "text-ok"}>
                {pct}% {tr("rightPct")}
              </b>
            </>
          )}
        </span>
      </div>
      {pct !== null && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bad-bg">
          <div className="h-full rounded-full bg-ok" style={{ width: `${pct}%` }} />
        </div>
      )}
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {(["en", "ar"] as const).map((l) => (
          <div key={l} dir={l === "ar" ? "rtl" : "ltr"} lang={l}>
            <p className="font-semibold leading-7 text-koc-navy">{q.question[l]}</p>
            <ol className="mt-2 space-y-1 text-sm">
              {q.options.map((o, i) => (
                <li key={i} className={`rounded-xl px-3 py-1.5 ${i === q.answer ? "bg-ok-bg font-semibold text-ok" : "bg-koc-mist"}`}>
                  {i === q.answer ? "✓ " : ""}
                  {o[l]}
                </li>
              ))}
            </ol>
            <p className="mt-2 text-sm leading-6 text-muted">{q.explanation[l]}</p>
          </div>
        ))}
      </div>
      {q.image && (
        <div className="mt-3 max-w-xs">
          <Illustration image={q.image} />
        </div>
      )}
      <p className="mt-2 text-xs text-muted">
        {tr("source")}: {q.source}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-[auto_1fr_auto] sm:items-start">
        <select value={st} onChange={(e) => setSt(e.target.value as Status)} className="field py-2.5" aria-label="Status">
          <option value="pending">{tr("pending")}</option>
          <option value="approved">✓ {tr("approved")}</option>
          <option value="changes">✎ {tr("changes")}</option>
        </select>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={tr("note")}
          rows={2}
          className="field py-2.5"
        />
        <button
          type="button"
          className="btn-primary"
          onClick={async () => {
            setMsg(null);
            try {
              await onSave(st, note);
              setMsg(tr("saved"));
            } catch (e) {
              setMsg((e as Error).message);
            }
          }}
        >
          {tr("save")}
        </button>
      </div>
      {(msg || review?.by) && (
        <p className="mt-2 text-xs text-muted">
          {msg && <b className="me-2 text-ok">{msg}</b>}
          {review?.by && (
            <>
              {tr("by")} {review.by} · {new Date(review.at).toLocaleString(lang === "ar" ? "ar-KW" : "en-GB")}
            </>
          )}
        </p>
      )}
    </li>
  );
}
