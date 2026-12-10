import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";
import { questions } from "../questions";
import { hashToObject, kv } from "./kv";
import { STATS_KEY } from "./game";

// Reviews:  review  hash questionId -> {status, note, by, at}   (no expiry)
export const REVIEW_KEY = "review";
export type ReviewStatus = "pending" | "approved" | "changes";
export type Review = { status: ReviewStatus; note: string; by: string; at: number };

export class AdminError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

const digest = (s: string) => createHash("sha256").update(s).digest();

/** The admin password is the ADMIN_PASSWORD environment variable (set it in Vercel). */
export function checkAdmin(given: string | null) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) throw new AdminError("Admin is not set up yet: add ADMIN_PASSWORD in Vercel → Settings → Environment Variables.", 503);
  if (!given || !timingSafeEqual(digest(given), digest(secret))) throw new AdminError("Wrong password", 401);
}

export async function adminData() {
  const [rawReviews, rawStats] = await kv.run([
    ["HGETALL", REVIEW_KEY],
    ["HGETALL", STATS_KEY],
  ]);
  const reviews = Object.fromEntries(
    Object.entries(hashToObject(rawReviews)).map(([id, v]) => [id, JSON.parse(v) as Review]),
  );
  const flat = hashToObject(rawStats);
  const stats = Object.fromEntries(
    questions.map((q) => [q.id, { answered: Number(flat[`${q.id}:n`] ?? 0), correct: Number(flat[`${q.id}:c`] ?? 0) }]),
  );
  return { reviews, stats };
}

export async function saveReview(id: string, status: string, note: string, by: string) {
  if (!questions.some((q) => q.id === id)) throw new AdminError("Unknown question", 400);
  if (!["pending", "approved", "changes"].includes(status)) throw new AdminError("Unknown status", 400);
  const review: Review = {
    status: status as ReviewStatus,
    note: note.slice(0, 2000),
    by: by.replace(/\s+/g, " ").trim().slice(0, 40),
    at: Date.now(),
  };
  await kv.run([["HSET", REVIEW_KEY, id, JSON.stringify(review)]]);
  return review;
}
