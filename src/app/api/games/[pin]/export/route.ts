import type { NextRequest } from "next/server";
import { exportCsv, GameError } from "@/lib/server/game";

/** Host only: the game's results as a CSV file (opens in Excel). */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/games/[pin]/export">) {
  try {
    const { pin } = await ctx.params;
    const hostKey = req.headers.get("x-host-key");
    if (!hostKey) throw new GameError("Only the host can do that", 403);
    const csv = await exportCsv(pin, hostKey);
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="koc-trivia-${pin}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (e) {
    if (e instanceof GameError) return Response.json({ error: e.message }, { status: e.status });
    console.error(e);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
