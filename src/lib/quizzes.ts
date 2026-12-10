import { categories, questions, type CategoryId, type Difficulty, type Text } from "./questions";
import { shuffle } from "./shuffle";

export type QuizId = CategoryId | "mixed" | "all";

export type Quiz = {
  id: QuizId;
  name: Text;
  blurb: Text;
  /** Question pools; `perGroup` questions are drawn from each. */
  groups: string[][];
  perGroup: number;
};

/** Every session has at least this many questions. */
export const MIN_QUESTIONS = 10;

const idsOf = (c: CategoryId) => questions.filter((q) => q.category === c).map((q) => q.id);

// Ready-made KOC quizzes: one per category (10 random questions), plus a mixed one (3 from each).
export const quizzes: Quiz[] = [
  ...categories.map((c) => ({
    id: c.id,
    name: c.name,
    blurb: c.blurb,
    groups: [idsOf(c.id)],
    perGroup: MIN_QUESTIONS,
  })),
  {
    id: "mixed",
    name: { en: "KOC Mixed Challenge", ar: "تحدي نفط الكويت المنوّع" },
    blurb: {
      en: "Three questions from every category.",
      ar: "ثلاثة أسئلة من كل فئة.",
    },
    groups: categories.map((c) => idsOf(c.id)),
    perGroup: 3,
  },
  {
    // Grand Challenge: every question in one game, the same number from each
    // subject, asked in rounds so no subject dominates any part of the game.
    id: "all",
    name: { en: "KOC Grand Challenge", ar: "التحدي الكبير لنفط الكويت" },
    blurb: {
      en: "Every question in one game – an equal share from all four subjects, mixed in rounds.",
      ar: "جميع الأسئلة في لعبة واحدة – بعدد متساوٍ من المواضيع الأربعة، موزعة على جولات.",
    },
    groups: categories.map((c) => idsOf(c.id)),
    // Equal share: as many as the smallest subject has.
    perGroup: Math.min(...categories.map((c) => idsOf(c.id).length)),
  },
];

/** Quizzes listed with the other ready-made games (the Grand Challenge has its own section). */
export const standardQuizzes = quizzes.filter((q) => q.id !== "all");

export const getQuiz = (id: string) => quizzes.find((q) => q.id === id);
export const quizLength = (q: Quiz) => q.groups.reduce((n, g) => n + Math.min(q.perGroup, g.length), 0);
export const poolSize = (q: Quiz) => q.groups.reduce((n, g) => n + g.length, 0);

/**
 * Random questions for one game, using questions not in `seen` first so a
 * returning host (and their room) doesn't get repeats until the pool runs out.
 */
export function drawQuestions(quiz: Quiz, seen: ReadonlySet<string>, rand: () => number = Math.random) {
  const picked = quiz.groups.map((group) => {
    const mixed = shuffle(group, rand);
    const fresh = mixed.filter((id) => !seen.has(id));
    const old = mixed.filter((id) => seen.has(id));
    return [...fresh, ...old].slice(0, quiz.perGroup);
  });
  if (picked.length === 1) return picked[0];
  // Several subjects: ask in rounds of one question per subject (subject order
  // shuffled each round), so every subject is spread evenly through the game.
  const rounds = Math.max(...picked.map((g) => g.length));
  const order: string[] = [];
  for (let r = 0; r < rounds; r++) {
    for (const g of shuffle(picked, rand)) if (g[r]) order.push(g[r]);
  }
  return order;
}

/** Seconds a player gets to answer one question in a live game. */
export const QUESTION_SECONDS = 20;

/** Harder questions are worth more in live games (speed points and the fastest bonus). */
export const POINTS_MULTIPLIER: Record<Difficulty, number> = { medium: 1, hard: 1.5, expert: 2 };
