import { categories, questions, type CategoryId, type Text } from "./questions";

export type QuizId = CategoryId | "mixed";

export type Quiz = {
  id: QuizId;
  name: Text;
  blurb: Text;
  questionIds: string[];
};

// Ready-made KOC quizzes: one per category, plus a mixed quiz.
export const quizzes: Quiz[] = [
  ...categories.map((c) => ({
    id: c.id,
    name: c.name,
    blurb: c.blurb,
    questionIds: questions.filter((q) => q.category === c.id).map((q) => q.id),
  })),
  {
    id: "mixed",
    name: { en: "KOC Mixed Challenge", ar: "تحدي نفط الكويت المنوّع" },
    blurb: {
      en: "Three questions from every category.",
      ar: "ثلاثة أسئلة من كل فئة.",
    },
    questionIds: categories.flatMap((c) =>
      questions.filter((q) => q.category === c.id).slice(0, 3).map((q) => q.id),
    ),
  },
];

export const getQuiz = (id: string) => quizzes.find((q) => q.id === id);

/** Seconds a player gets to answer one question in a live game. */
export const QUESTION_SECONDS = 20;
