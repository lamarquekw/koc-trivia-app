// Shapes shared by the live-game API and the host/player screens.

export type Phase = "lobby" | "question" | "reveal" | "finished";

export type RankedPlayer = { id: string; name: string; score: number; rank: number };

export type GameView = {
  pin: string;
  quizId: string;
  phase: Phase;
  qIndex: number;
  total: number;
  questionId: string | null;
  /** Server clock at response time, so clients can correct for skew. */
  serverNow: number;
  questionStartedAt: number;
  timeLimitMs: number;
  playerCount: number;
  answeredCount: number;
  /** Lobby: everyone who joined. Reveal/finished: ranked top players. */
  players: RankedPlayer[];
  /** Reveal/finished only: how many picked each option. */
  distribution: number[] | null;
  /** Reveal/finished only: index of the correct option. */
  answer: number | null;
  /** Reveal/finished only: the fastest correct answers to this question, with their bonus. */
  fastest: { name: string; ms: number; bonus: number }[];
  /** Present when the request carries a player id. */
  you: {
    id: string;
    name: string;
    score: number;
    rank: number;
    answered: boolean;
    /** points = speed points + fastest bonus; ms = time taken to answer. */
    last: { choice: number; correct: boolean; points: number; bonus: number; ms: number | null } | null;
  } | null;
  isHost: boolean;
  /** The host ended the game (or left) before all questions were asked. */
  endedEarly: boolean;
};
