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
  const metrics = {
    users: [
      { label: "Total Users", value: value(users[0], "total") },
      { label: "Connected GitHub Accounts", value: value(users[0], "connected") },
      { label: "Active Users", value: value(users[0], "active") },
      { label: "Daily Active Users", value: value(users[0], "dau") },
      { label: "Monthly Active Users", value: value(users[0], "mau") },
    ],
    badges: [
      { label: "Total Badge Requests", value: value(badge[0], "total") },
      { label: "Daily Badge Requests", value: value(badge[0], "today") },
      { label: "Most Viewed Badge", value: badge[0]?.most_viewed ?? "None" },
      { label: "Total Streak Users", value: value(badge[0], "streak_users") },
      { label: "README Integrations", value: value(readme[0], "total") },
    ],
    sync: [
      { label: "Daily Sync Jobs", value: value(sync[0], "today") },
      { label: "Successful Syncs", value: value(sync[0], "success") },
      { label: "Failed Syncs", value: value(sync[0], "failed") },
      { label: "Average Sync Time", value: value(sync[0], "average_ms"), suffix: " ms" },
    ],
  };
  const chartData = growth.map((row) => ({ day: row.day, users: row.users, badges: row.badges, updates: row.updates, integrations: row.integrations }));
  return <main className="admin-shell" id="main-content" tabIndex={-1}>
    <header className="admin-header">
      <div><p className="section-kicker">GitPluse control center</p><h1>Admin Dashboard</h1><p>Live product, badge, synchronization, and system analytics.</p></div>
      <span className="admin-live"><i/> Live database</span>
    </header>
    <section className="admin-section" aria-labelledby="user-analytics">
      <div className="admin-section-heading"><div><p className="section-kicker">Users</p><h2 id="user-analytics">User Analytics</h2></div><span>Accounts and activity</span></div>
      <div className="admin-grid">{metrics.users.map((metric) => <article className="admin-metric" key={metric.label}><p>{metric.label}</p><strong>{metric.value}</strong><span>GitPluse users</span></article>)}</div>
    </section>
    <section className="admin-section" aria-labelledby="badge-analytics">
      <div className="admin-section-heading"><div><p className="section-kicker">Badges</p><h2 id="badge-analytics">Badge & Integration Analytics</h2></div><span>Usage and README adoption</span></div>
      <div className="admin-grid">{metrics.badges.map((metric) => <article className={`admin-metric${metric.label === "Most Viewed Badge" ? " admin-metric-wide" : ""}`} key={metric.label}><p>{metric.label}</p><strong>{metric.value}</strong><span>{metric.label === "Most Viewed Badge" ? "Top requested username" : "Current total"}</span></article>)}</div>
    </section>
    <section className="admin-section" aria-labelledby="sync-analytics">
      <div className="admin-section-heading"><div><p className="section-kicker">Synchronization</p><h2 id="sync-analytics">Sync Analytics</h2></div><span>Daily jobs and performance</span></div>
      <div className="admin-grid admin-grid-sync">{metrics.sync.map((metric) => <article className="admin-metric" key={metric.label}><p>{metric.label}</p><strong>{metric.value}{metric.suffix ?? ""}</strong><span>{metric.label === "Average Sync Time" ? "Across completed jobs" : "Current period"}</span></article>)}</div>
    </section>
    <section className="admin-panel" aria-labelledby="growth-heading">
      <div className="admin-panel-heading"><div><p className="section-kicker">Growth</p><h2 id="growth-heading">30-day activity</h2></div><span>New users, badge usage, streak updates, and README integrations</span></div>
      <AdminGrowthChart data={chartData}/>
    </section>
    <div className="admin-bottom-grid">
      <section className="admin-panel" aria-labelledby="errors-heading">
        <div className="admin-panel-heading"><div><p className="section-kicker">Diagnostics</p><h2 id="errors-heading">Recent sync errors</h2></div><span>Latest 10 failed jobs</span></div>
        {errors.length ? <div className="admin-error-table"><table><thead><tr><th>User</th><th>Time</th><th>Error</th></tr></thead><tbody>{errors.map((row) => <tr key={`${row.username}-${row.started_at}`}><td>@{row.username}</td><td>{new Date(row.started_at).toLocaleString()}</td><td>{row.error}</td></tr>)}</tbody></table></div> : <div className="admin-empty"><i>✓</i><div><strong>No sync errors</strong><p>Failed sync jobs will appear here.</p></div></div>}
      </section>
      <section className="admin-panel admin-health" aria-labelledby="health-heading">
        <div className="admin-panel-heading"><div><p className="section-kicker">Operations</p><h2 id="health-heading">System health</h2></div><span>Configuration status</span></div>
        <div className="admin-health-grid">
          <article><i className="healthy"/> <div><p>Database</p><strong>Connected</strong></div></article>
          <article><i className="healthy"/> <div><p>Cron</p><strong>01:00 UTC</strong></div></article>
          <article><i/> <div><p>GitHub API</p><strong>Inspect headers</strong></div></article>
          <article><i/> <div><p>Server health</p><strong>Vercel runtime</strong></div></article>
        </div>
      </section>
    </div>
  </main>;
}
