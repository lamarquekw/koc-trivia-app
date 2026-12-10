import type { CategoryId } from "./questions";

/** Friendly icon and accent colours for each subject. */
export const categoryStyle: Record<CategoryId, { icon: string; tint: string; text: string; bar: string }> = {
  history: { icon: "🏛️", tint: "bg-[#fff3e0] dark:bg-[#3a2a12]", text: "text-[#a35a00] dark:text-[#ffb547]", bar: "from-[#f5a524] to-[#e07b00]" },
  "marine-hse": { icon: "🛟", tint: "bg-[#e4f7f4] dark:bg-[#0f3531]", text: "text-[#0b7a6c] dark:text-[#4fe0c9]", bar: "from-[#20c4ae] to-[#0b8f7e]" },
  "marine-tech": { icon: "⚓", tint: "bg-[#ece9fd] dark:bg-[#272050]", text: "text-[#5a3fc0] dark:text-[#b3a2ff]", bar: "from-[#8b6cf6] to-[#5a3fc0]" },
  general: { icon: "🛢️", tint: "bg-koc-mist", text: "text-koc", bar: "from-koc-bright to-koc" },
};

export const difficultyStyle = {
  medium: "bg-sun-bg text-sun-ink",
  hard: "bg-bad-bg text-bad",
  expert: "bg-gradient-to-r from-[#7a1220] to-[#c62f3b] text-white",
} as const;

export const difficultyIcon = { medium: "●", hard: "●●", expert: "🔥" } as const;
