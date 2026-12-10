import { categories, questions, type CategoryId, type Text } from "./questions";
import { shuffle } from "./shuffle";

export type QuizId = CategoryId | "mixed";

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
];

export const getQuiz = (id: string) => quizzes.find((q) => q.id === id);
export const quizLength = (q: Quiz) => q.groups.reduce((n, g) => n + Math.min(q.perGroup, g.length), 0);
export const poolSize = (q: Quiz) => q.groups.reduce((n, g) => n + g.length, 0);

/**
 * Random questions for one game, using questions not in `seen` first so a
 * returning host (and their room) doesn't get repeats until the pool runs out.
 */
export function drawQuestions(quiz: Quiz, seen: ReadonlySet<string>, rand: () => number = Math.random) {
  const picked = quiz.groups.flatMap((group) => {
    const mixed = shuffle(group, rand);
    const fresh = mixed.filter((id) => !seen.has(id));
    const old = mixed.filter((id) => seen.has(id));
    return [...fresh, ...old].slice(0, quiz.perGroup);
  });
  return shuffle(picked, rand);
}

/** Seconds a player gets to answer one question in a live game. */
export const QUESTION_SECONDS = 20;
