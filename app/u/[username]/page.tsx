import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/ui/brand";
import { Copy } from "@/components/badge/copy-markdown";
import { ShareButton } from "@/components/profile/share-button";
import { PulseScoreCard } from "@/components/dashboard/pulse-score-card";
import { Achievements } from "@/components/dashboard/achievements";
import { LazyAnalyticsCharts } from "@/components/charts/lazy-analytics-charts";
import { getPublicPulseProfile } from "@/lib/public-pulse";
import { PublicGitHubError } from "@/lib/github/github";
import { getAchievements } from "@/lib/achievements";
import { buildChartData } from "@/lib/chart-data";
import { formatDate, formatRelativeDate } from "@/lib/utils";
import "./profile.css";

type Props = { params: Promise<{ username: string }> };
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const title = `${username} | GitPulse profile`;
  const description = `Explore ${username}'s public GitHub activity, score, repositories and achievements.`;
  return { title, description, openGraph: { title, description, type: "profile" } };
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;
  let report;
  try { report = await getPublicPulseProfile(username); }
  catch (error) {
    if (error instanceof PublicGitHubError && [400, 404].includes(error.status)) notFound();
    return <div className="shell"><Nav/><main className="profile" id="main-content" tabIndex={-1}><h1>GitHub is temporarily unavailable</h1>
      <p className="muted">Please try again later.</p><Link href="/">Return home</Link></main></div>;
  }
  const { user, repositories } = report;
  const recent = [...repositories].sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at)).slice(0, 10);
  return <div className="shell"><Nav/><main className="public-report" id="main-content" tabIndex={-1}>
    <section className="card public-identity">
      <Image className="avatar" src={user.avatar_url} alt="" width={88} height={88}/>
      <div><p className="section-kicker">Public profile</p><h1>{user.name || user.login}</h1>
        <a className="muted" href={user.html_url}>@{user.login} ↗</a>
        {user.bio && <p className="muted">{user.bio}</p>}
      </div>
      <ShareButton/>
    </section>
    <PulseScoreCard result={report}/>
    <Achievements items={getAchievements(user, repositories)}/>
    <LazyAnalyticsCharts data={buildChartData(repositories)}/>
    <section className="panel">
      <p className="section-kicker">Repository directory</p><h2>Recent repositories</h2>
      {recent.length ? <ul className="public-repositories">{recent.map(repo => <li key={repo.id}>
        <div><a href={repo.html_url}>{repo.name}</a>{repo.description && <p>{repo.description}</p>}</div>
        <span>{repo.language || "Other"} · ★ {repo.stargazers_count}</span>
      </li>)}</ul> : <p className="muted">No public repositories in this report.</p>}
    </section>
    <section className="panel">
      <p className="section-kicker">Recent activity</p><h2>Latest repository updates</h2>
      <ul className="public-repositories">{recent.slice(0, 5).map(repo => <li key={repo.id}>
        <a href={repo.html_url}>{repo.name}</a><span title={formatDate(repo.updated_at)}>{formatRelativeDate(repo.updated_at)}</span>
      </li>)}</ul>
    </section>
    <section className="card"><h2>Embed your badge</h2><p className="muted">Choose a theme and copy the Markdown into your README.</p><Copy username={user.login}/></section>
  </main></div>;
}
