# KOC Trivia

A bilingual (English / العربية) trivia app about Kuwait Oil Company, styled after kockw.com.

- **Live games**: a host picks a ready-made KOC quiz and gets a 6-digit game PIN. Players join at `/join` on their phones, answer against a 20-second timer, and earn up to 1000 points for answering correctly and fast. The host screen shows the answer split, an explanation, the leaderboard and a final podium.
- **Practice**: browse and search every question, answer it, read the explanation, and track your score (saved in this browser).
- **Quizzes**: KOC History, KOC Marine HSE, KOC Marine Maintenance & Technical, General KOC, and a mixed challenge.

> Questions are drafts. History and General come from kockw.com; Marine HSE and Maintenance & Technical come from general maritime standards (ISGOTT, MARPOL, SOLAS, class and insurance practice). KOC subject-matter experts should review them. Edit them in `src/lib/questions.ts`, and set `reviewed: true` once a question is checked.

## Run locally

```bash
npm install
npm run dev
```

Without database settings, live games are kept in server memory. That is fine for local testing, but not for production.

## Deploy on Vercel (shared database)

Live games need a shared store because Vercel runs many server instances.

1. Import this repository in Vercel.
2. In the project, open **Storage → Marketplace → Upstash (Redis)** and connect a database. Vercel adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`).
3. Redeploy. Games expire automatically after 6 hours.

Players poll the server once a second, which comfortably handles a room of colleagues on Upstash's free tier.

## Where things are

| Path | What |
| --- | --- |
| `src/lib/questions.ts` | Question bank (EN + AR), categories |
| `src/lib/quizzes.ts` | Ready-made live quizzes, timer length |
| `src/lib/server/game.ts` | Game rules: PINs, joining, scoring, host controls |
| `src/lib/server/kv.ts` | Upstash Redis REST client, plus an in-memory fallback |
| `src/app/api/games` | Live game API |
| `src/components/live` | Host, join and player screens |
