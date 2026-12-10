import { adminData, AdminError, checkAdmin, saveReview } from "@/lib/server/admin";

const key = (req: Request) => req.headers.get("x-admin-key");

export async function GET(req: Request) {
  try {
    checkAdmin(key(req));
    return Response.json(await adminData());
  } catch (e) {
    return errorResponse(e);
  }
}

export async function POST(req: Request) {
  try {
    checkAdmin(key(req));
    const { id, status, note, by } = (await req.json()) as Record<string, string | undefined>;
    return Response.json(await saveReview(String(id), String(status), String(note ?? ""), String(by ?? "")));
  } catch (e) {
    return errorResponse(e);
  }
}

function errorResponse(e: unknown) {
  if (e instanceof AdminError) return Response.json({ error: e.message }, { status: e.status });
  console.error(e);
  return Response.json({ error: "Server error" }, { status: 500 });
}
