import { fetchPublicOrganizations } from "@/lib/github/profile";
import { formatBytes, formatNumber } from "@/lib/utils";

type RepositoryHighlight = {
  id: number; name: string; html_url: string; size: number; watchers_count: number;
};

export async function PublicHighlights({ username, repositories }: {
  username: string; repositories: RepositoryHighlight[];
}) {
  const watchers = repositories.reduce((total, repo) => total + repo.watchers_count, 0);
  const largest = repositories.reduce<RepositoryHighlight | undefined>(
    (best, repo) => !best || repo.size > best.size ? repo : best, undefined
  );
  let organizations: Awaited<ReturnType<typeof fetchPublicOrganizations>> | null = null;
  try { organizations = await fetchPublicOrganizations(username); } catch { /* Keep other highlights available. */ }
  return <section className="public-highlights" aria-label="Additional public highlights">
    <article className="panel">
      <p className="section-kicker">Community</p><h2>Organizations</h2>
      {organizations === null ? <p className="empty-copy">Organization data is temporarily unavailable.</p> :
        organizations.length ? <div className="organization-list">{organizations.map(org =>
          <a href={`https://github.com/${encodeURIComponent(org.login)}`} key={org.login}>
            <Image src={org.avatar_url} alt="" width={26} height={26}/>{org.login}
          </a>)}</div> : <p className="empty-copy">No public organizations listed.</p>}
    </article>
    <article className="panel">
      <p className="section-kicker">Repository volume</p><h2>{formatNumber(watchers)} watchers</h2>
      <p className="empty-copy">Sum of watcher counts across the repositories in this report.</p>
    </article>
    <article className="panel">
      <p className="section-kicker">Largest repository</p>
      {largest ? <><h2><a href={largest.html_url}>{largest.name}</a></h2><p className="empty-copy">{formatBytes(largest.size)} reported size</p></> :
        <p className="empty-copy">No repository data available.</p>}
    </article>
  </section>;
}
import Image from "next/image";
