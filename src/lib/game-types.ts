// Shapes shared by the live-game API and the host/player screens.

export type Phase = "lobby" | "question" | "reveal" | "finished";

export type RankedPlayer = { id: string; name: string; avatar: string; team?: string; score: number; rank: number };

/** Team score is the average of its members' scores. */
export type RankedTeam = { name: string; members: number; score: number; rank: number };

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
  /** Server time the host paused the current question, or null. */
  pausedAt: number | null;
  /** The host skipped the current question (no points). */
  skipped: boolean;
  playerCount: number;
  answeredCount: number;
  /** Host: everyone. Lobby: everyone. Reveal/finished: ranked top players. */
  players: RankedPlayer[];
  /** Team names (empty when not playing in teams). */
  teamNames: string[];
  /** Lobby/reveal/finished in team games: ranked teams. */
  teams: RankedTeam[];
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
    avatar: string;
    team: string | null;
    teamRank: number | null;
    score: number;
    rank: number;
    /** Correct answers in a row so far. */
    streak: number;
    answered: boolean;
    /** points = speed points + fastest bonus + streak bonus; ms = time taken to answer. */
    last: {
      choice: number;
      correct: boolean;
      points: number;
      bonus: number;
      streakBonus: number;
      ms: number | null;
    } | null;
  } | null;
  isHost: boolean;
  /** The host ended the game (or left) before all questions were asked. */
  endedEarly: boolean;
};
