import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { AdminGrowthChart } from "@/components/admin/admin-growth-chart";

export default async function AdminPage() {
  const session = await auth();
  const allowed = (process.env.ADMIN_GITHUB_USERS ?? "").split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  if (!session?.user?.username || !allowed.includes(session.user.username.toLowerCase())) redirect("/");
  const sql = getDb();
  const [users, badge, sync, readme, errors, growth] = await Promise.all([
    sql<{ total: number; connected: number; active: number; dau: number; mau: number }[]>`select count(*)::int total,count(*) filter(where access_token_encrypted is not null)::int connected,count(*) filter(where updated_at > now()-interval '30 days')::int active,count(*) filter(where updated_at > now()-interval '1 day')::int dau,count(*) filter(where updated_at > now()-interval '30 days')::int mau from gitpulse_users`,
    sql<{ total: number; today: number; streak_users: number; most_viewed: string | null }[]>`select (select count(*)::int from gitpulse_badge_requests) total,(select count(*)::int from gitpulse_badge_requests where requested_at > now()-interval '1 day') today,(select count(*)::int from gitpulse_streaks where current_streak>0) streak_users,(select username from gitpulse_badge_requests group by username order by count(*) desc limit 1) most_viewed`,
    sql<{ total: number; today: number; success: number; failed: number; average_ms: number }[]>`select count(*)::int total,count(*) filter(where started_at > now()-interval '1 day')::int today,count(*) filter(where status='success')::int success,count(*) filter(where status='failed')::int failed,coalesce(round(avg(duration_ms)),0)::int average_ms from gitpulse_sync_jobs`,
    sql<{ total: number }[]>`select count(*)::int total from gitpulse_readme_integrations where enabled=true`,
    sql<{ username: string; error: string; started_at: string }[]>`select username,error,started_at::text from gitpulse_sync_jobs where status='failed' order by started_at desc limit 10`,
    sql<{ day: string; users: number; badges: number; updates: number; integrations: number }[]>`
      select d::date::text as "day",
        (select count(*)::int from gitpulse_users where created_at::date=d)::int users,
        (select count(*)::int from gitpulse_badge_requests where requested_at::date=d)::int badges,
        (select count(*)::int from gitpulse_streaks where updated_at::date=d)::int updates,
        (select count(*)::int from gitpulse_readme_integrations where enabled=true and updated_at::date=d)::int integrations
      from generate_series(current_date-29,current_date,'1 day') d order by d`,
  ]);
  const value = (row: unknown, key: string) => (row as Record<string, number> | undefined)?.[key] ?? 0;
  return <main className="document-shell admin-shell"><h1>GitPulse Admin</h1>
    <section className="admin-grid">
      {["Total Users","Connected GitHub Accounts","Active Users","Daily Active Users","Monthly Active Users","Total Badge Requests","Daily Badge Requests","Most Viewed Badge","Total Streak Users","README Integrations","Daily Sync Jobs","Successful Syncs","Failed Syncs","Average Sync Time"].map((label,index) => {
        const values = [value(users[0],"total"),value(users[0],"connected"),value(users[0],"active"),value(users[0],"dau"),value(users[0],"mau"),value(badge[0],"total"),value(badge[0],"today"),badge[0]?.most_viewed ?? "None",value(badge[0],"streak_users"),value(readme[0],"total"),value(sync[0],"today"),value(sync[0],"success"),value(sync[0],"failed"),value(sync[0],"average_ms")];
        return <article className="panel" key={label}><p>{label}</p><strong>{values[index]}{index===13?" ms":""}</strong></article>;
      })}
    </section>
    <section className="panel"><h2>Growth · 30 days</h2><AdminGrowthChart data={growth.map((row) => ({ day: row.day, users: row.users, badges: row.badges, updates: row.updates, integrations: row.integrations }))}/></section>
    <section className="panel"><h2>Recent sync errors</h2>{errors.length ? errors.map((row) => <p key={`${row.username}-${row.started_at}`}>{row.username}: {row.error}</p>) : <p>No sync errors.</p>}</section>
    <section className="panel"><h2>System health</h2><p>Database: connected</p><p>Cron: configured at 01:00 UTC</p><p>GitHub API rate limit: inspect response headers during requests.</p></section>
  </main>;
}
