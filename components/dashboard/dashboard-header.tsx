import Link from "next/link";

export function DashboardHeader({ username }: { username: string }) {
  return <header className="dashboard-heading">
    <div>
      <p className="dashboard-eyebrow"><span/> Workspace / Overview</p>
      <h1>Developer overview</h1>
      <p className="dashboard-description">Your GitHub profile and repository insights in one place.</p>
    </div>
    <div className="dashboard-heading-actions"><GlobalSearch compact/>
      <Link className="dashboard-profile-link" href="/settings">Settings</Link>
      <a className="dashboard-profile-link" href={`/u/${encodeURIComponent(username)}`}>
        Public profile <span aria-hidden="true">↗</span>
      </a>
    </div>
  </header>;
}
import { GlobalSearch } from "@/components/search/global-search";
