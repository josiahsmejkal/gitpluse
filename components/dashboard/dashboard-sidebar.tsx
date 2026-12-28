import Link from "next/link";
import { LogoutButton } from "@/components/auth/logout-button";
import { PulseMark } from "@/components/ui/brand";

const navigation = [
  { label: "Overview", href: "#overview", icon: "M3 3h8v8H3zM14 3h7v8h-7zM3 14h8v7H3zM14 14h7v7h-7z" },
  { label: "Repositories", href: "#repositories", icon: "M4 5h6l2 3h8v12H4z" },
  { label: "Languages", href: "#languages", icon: "m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" },
  { label: "Activity", href: "#activity", icon: "M2 12h5l3-8 4 16 3-8h5" }
];

export function DashboardSidebar({ username }: { username?: string }) {
  return (
    <aside className="dashboard-sidebar" aria-label="Dashboard navigation">
      <Link className="dashboard-brand" href="/">
        <span className="dashboard-brand-mark"><PulseMark /></span>
        <span>GitPulse</span>
      </Link>
      <nav className="dashboard-nav">
        {navigation.map(({ label, href, icon }, index) =>
          <a key={label} className={`dashboard-nav-item${index === 0 ? " active" : ""}`} href={href} aria-current={index === 0 ? "page" : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon}/></svg>
            {label}
          </a>
        )}
      </nav>
      <div className="dashboard-sidebar-footer">
        {username ? <p>@{username}</p> : null}
        <LogoutButton />
      </div>
    </aside>
  );
}
