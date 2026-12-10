import { createGame, GameError } from "@/lib/server/game";

export async function POST(request: Request) {
  try {
    const { quizId, seen, seconds, teams } = (await request.json()) as {
      quizId?: string;
      seen?: unknown;
      seconds?: number;
      teams?: unknown;
    };
    // `seen`: questions this host has already played, so new games avoid repeats.
    const game = await createGame(String(quizId ?? ""), Array.isArray(seen) ? (seen as string[]) : [], {
      seconds: Number(seconds),
      teams: Array.isArray(teams) ? (teams as string[]) : [],
    });
    return Response.json(game, { status: 201 });
  } catch (e) {
    return errorResponse(e);
  }
}

function errorResponse(e: unknown) {
  if (e instanceof GameError) return Response.json({ error: e.message }, { status: e.status });
  console.error(e);
  return Response.json({ error: "Server error" }, { status: 500 });
}
