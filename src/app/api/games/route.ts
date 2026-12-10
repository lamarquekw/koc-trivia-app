import { createGame, GameError } from "@/lib/server/game";

export async function POST(request: Request) {
  try {
    const { quizId } = (await request.json()) as { quizId?: string };
    const game = await createGame(String(quizId ?? ""));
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
