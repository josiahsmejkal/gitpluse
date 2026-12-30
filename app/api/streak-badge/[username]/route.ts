import { getDb } from "@/lib/db";
import { renderStreakBadge } from "@/lib/streak-badge";

export async function GET(_request: Request, { params }: { params: Promise<{ username: string }> }) {
  const username = (await params).username;
  try {
    const sql = getDb();
    const rows = await sql<{ current_streak: number; longest_streak: number; last_sync_at: string }[]>`
      select current_streak,longest_streak,last_sync_at from gitpulse_streaks where username=${username}`;
    if (!rows[0]) return new Response("Streak unavailable", { status: 404 });
    await sql`insert into gitpulse_badge_requests (username) values (${username})`;
    return new Response(renderStreakBadge(rows[0].current_streak, rows[0].longest_streak, rows[0].last_sync_at), {
      headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=900", "X-GitPulse-Streak": String(rows[0].current_streak) },
    });
  } catch (error) {
    console.error("GitPulse streak badge failed.", error);
    return new Response("Streak unavailable", { status: 503 });
  }
}
