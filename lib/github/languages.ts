import type { PublicRepository } from "./repositories";

/** Distribution by primary language, measured in repositories. */
export function languageDistribution(repositories: PublicRepository[]) {
  const counts = new Map<string, number>();
  for (const repo of repositories) if (repo.language) counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
  return [...counts].map(([name, count]) => ({ name, count, percentage: total ? Math.round(count / total * 100) : 0 }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
