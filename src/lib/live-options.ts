// Options shared by the host setup, join form and game server.

/** Avatars players can pick when joining. */
export const AVATARS = ["🐬", "🦈", "🐙", "🦀", "🐢", "🐳", "🦭", "🦜", "🦅", "🐪", "⚓", "🚤", "⛴️", "🛟", "🌴", "🔥", "⚡", "🌟", "🎯", "🚀"];

/** Seconds per question the host can choose. */
export const TIMER_CHOICES = [10, 20, 30] as const;

export const MAX_TEAMS = 8;

/** Correct answers in a row: 3–4 in a row earn +100, 5 or more +200 (× difficulty). */
export function streakBonus(streak: number) {
  return streak >= 5 ? 200 : streak >= 3 ? 100 : 0;
}
