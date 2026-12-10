import { getQuestion } from "@/lib/questions";
import { kv } from "@/lib/server/kv";
import { STATS_KEY } from "@/lib/server/game";

/** Practice answers add to the same anonymous per-question counts as live games. */
export async function POST(request: Request) {
  try {
    const { id, correct } = (await request.json()) as { id?: string; correct?: boolean };
    if (!id || !getQuestion(id)) return Response.json({ error: "Unknown question" }, { status: 400 });
    await kv.run([
      ["HINCRBY", STATS_KEY, `${id}:n`, 1],
      ["HINCRBY", STATS_KEY, `${id}:c`, correct ? 1 : 0],
    ]);
    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
