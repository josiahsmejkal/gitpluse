export type Profile = {
  login: string; name: string | null; avatar_url: string; html_url: string;
  public_repos: number; created_at: string;
};
type Repository = { description: string | null; license: unknown; stargazers_count: number; fork: boolean };
export async function getProfile(username: string) {
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(username)) return null;
  const options = { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 900 } };
  const base = "https://api.github.com/users/" + encodeURIComponent(username);
  const response = await fetch(base, options);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("GitHub is temporarily unavailable.");
  const user = await response.json() as Profile;
  const reposResponse = await fetch(base + "/repos?per_page=100&sort=updated", options);
  if (!reposResponse.ok) throw new Error("GitHub repositories are temporarily unavailable.");
  const repos = (await reposResponse.json() as Repository[]).filter(r => !r.fork);
  const years = Math.max(0, (Date.now() - Date.parse(user.created_at)) / 31557600000);
  const licensed = repos.filter(r => r.license).length;
  const stars = repos.reduce((n, r) => n + r.stargazers_count, 0);
  const score = Math.min(100, Math.round(Math.min(user.public_repos, 20) * 2 + Math.min(years, 5) * 4 + (repos.length ? licensed / repos.length * 20 : 0) + Math.min(stars, 20)));
  return { user, score, years, licensed, sampled: repos.length, stars, date: new Date().toISOString().slice(0, 10) };
}
