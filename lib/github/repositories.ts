import { fetchPublicGitHub, isGitHubUsername, PublicGitHubError } from "./github";

export type PublicRepository = {
  id: number; name: string; html_url: string; description: string | null;
  language: string | null; stargazers_count: number; forks_count: number;
  watchers_count: number; size: number; fork: boolean; archived: boolean;
  created_at: string; updated_at: string; pushed_at: string | null;
  license: { name: string } | null;
};

/** Bound pagination so large accounts do not exhaust the public API quota. */
export async function fetchPublicRepositories(username: string, maxPages = 5) {
  if (!isGitHubUsername(username)) throw new PublicGitHubError("Invalid GitHub username.", 400);
  const repositories: PublicRepository[] = [];
  const pages = Math.max(1, Math.min(10, Math.floor(maxPages) || 1));
  for (let page = 1; page <= pages; page++) {
    const batch = await fetchPublicGitHub<PublicRepository[]>(
      `/users/${encodeURIComponent(username)}/repos?type=owner&sort=updated&per_page=100&page=${page}`
    );
    repositories.push(...batch);
    if (batch.length < 100) break;
  }
  return repositories;
}
