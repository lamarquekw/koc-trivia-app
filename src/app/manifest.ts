import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KOC Trivia",
    short_name: "KOC Trivia",
    description: "Kuwait Oil Company trivia – live team games and practice questions.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f9fd",
    theme_color: "#0060a9",
    icons: [
      { src: "/icons/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
