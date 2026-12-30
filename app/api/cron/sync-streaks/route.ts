import { getDb } from "@/lib/db";
import { syncUserStreak } from "@/lib/sync-streak";

export const runtime = "nodejs";
export const maxDuration = 300;

export async function GET(request: Request) {
  if (request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const sql = getDb();
  const users = await sql<{ username: string }[]>`select username from gitpulse_users where auto_sync=true`;
  const results = await Promise.allSettled(users.map((user) => syncUserStreak(user.username)));
  return Response.json({
    total: users.length,
    successful: results.filter((result) => result.status === "fulfilled").length,
    failed: results.filter((result) => result.status === "rejected").length,
  });
}
