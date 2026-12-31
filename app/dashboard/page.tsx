import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { GitHubApiError } from "@/lib/github";
import { getProfileAnalysis } from "@/lib/profile";
import { formatNumber } from "@/lib/utils";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { PublicHighlights } from "@/components/dashboard/public-highlights";
import { LazyAnalyticsCharts } from "@/components/charts/lazy-analytics-charts";
import { buildChartData } from "@/lib/chart-data";
import { evaluateProfileHealth } from "@/lib/profile-health";
import { calculatePulseScore } from "@/lib/pulse-score";
import { PulseScoreCard } from "@/components/dashboard/pulse-score-card";
import { Achievements } from "@/components/dashboard/achievements";
import { getAchievements } from "@/lib/achievements";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ProfileCard } from "@/components/profile/profile-card";
import { ProfileHealth } from "@/components/profile/profile-health";
import { StatCard } from "@/components/cards/stat-card";
import { LanguageList } from "@/components/repositories/language-list";
import { RepositoryTable } from "@/components/repositories/repository-table";
import { RepositoryInsights } from "@/components/repositories/repository-insights";
import { ActivityPanel } from "@/components/repositories/activity-panel";
import { StreakCard } from "@/components/dashboard/streak-card";
import { getDb } from "@/lib/db";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }
  const username = session.user.username;
  if (!username) redirect("/");

  try {
    const data = await getProfileAnalysis(username, session.user.accessToken);
    let streak = null;
    try {
      const sql = getDb();
      const rows = await sql<{ current_streak: number; longest_streak: number; last_sync_at: string | null }[]>`
        select current_streak,longest_streak,last_sync_at from gitpulse_streaks where username=${username}`;
      const users = await sql<{ auto_sync: boolean }[]>`select auto_sync from gitpulse_users where username=${username}`;
      streak = rows[0] ? { ...rows[0], autoSync: users[0]?.auto_sync ?? false } : null;
    } catch (error) {
      console.warn("GitPluse streak data unavailable.", error);
    }
    return renderDashboard(data, username, streak);
  } catch (error) {
    const message =
      error instanceof GitHubApiError
        ? error.message
        : "GitHub profile analysis could not be loaded.";
    return (
      <main className="dashboard-shell" id="main-content" tabIndex={-1}>
        <DashboardSidebar username={username} />
        <div className="dashboard-main">
          <section className="dashboard-error" role="alert">
            <p className="section-kicker">Analysis unavailable</p>
            <h1>Unable to load profile data</h1>
            <p>{message}</p>
            <Link className="secondary" href="/dashboard">Try again</Link>
          </section>
        </div>
      </main>
    );
  }
}

function renderDashboard(data: Awaited<ReturnType<typeof getProfileAnalysis>>, username: string, streak: { current_streak: number; longest_streak: number; last_sync_at: string | null; autoSync: boolean } | null) {
  const { profile, repositories, analysis } = data;

  return (
    <main className="dashboard-shell" id="main-content" tabIndex={-1}>
      <DashboardSidebar username={username} />
      <div className="dashboard-main">
        <DashboardHeader username={username} />
        <ProfileCard profile={profile} />
        <PulseScoreCard result={calculatePulseScore(profile, repositories)} />
        <StreakCard username={username} current={streak?.current_streak ?? 0} longest={streak?.longest_streak ?? 0} lastSync={streak?.last_sync_at ?? null} autoSync={streak?.autoSync ?? false}/>
        <Achievements items={getAchievements(profile, repositories)} />

        <section className="stats-grid" aria-label="Repository statistics">
          <StatCard label="Repositories" value={formatNumber(analysis.totalRepositories)} detail="Public repositories" />
          <StatCard label="Total stars" value={formatNumber(analysis.totalStars)} detail="Across repositories" />
          <StatCard label="Total forks" value={formatNumber(analysis.totalForks)} detail="Across repositories" />
          <StatCard label="Average stars" value={analysis.averageStars.toFixed(1)} detail="Per repository" />
          <StatCard label="Average forks" value={analysis.averageForks.toFixed(1)} detail="Per repository" />
        </section>

        <RepositoryInsights repositories={repositories} analysis={analysis} />
        <PublicHighlights username={profile.login} repositories={repositories} />
        <LazyAnalyticsCharts data={buildChartData(repositories)} />

        <section className="dashboard-two-column">
          <ProfileHealth {...evaluateProfileHealth(profile, repositories)} />
          <LanguageList languages={analysis.languages} />
        </section>

        <RepositoryTable repositories={repositories} />
        <ActivityPanel repositories={repositories} />
      </div>
    </main>
  );
}
