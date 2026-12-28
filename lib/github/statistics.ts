import type { PublicRepository } from "./repositories";
import { languageDistribution } from "./languages";

export function repositoryStatistics(repositories: PublicRepository[]) {
  const sum = (select: (repo: PublicRepository) => number) => repositories.reduce((total, repo) => total + select(repo), 0);
  const largest = (compare: (repo: PublicRepository) => number) =>
    repositories.reduce<PublicRepository | undefined>((best, repo) => !best || compare(repo) > compare(best) ? repo : best, undefined);
  return {
    total: repositories.length,
    stars: sum(repo => repo.stargazers_count),
    forks: sum(repo => repo.forks_count),
    watchers: sum(repo => repo.watchers_count),
    mostStarred: largest(repo => repo.stargazers_count),
    mostForked: largest(repo => repo.forks_count),
    largest: largest(repo => repo.size),
    newest: largest(repo => Date.parse(repo.created_at)),
    oldest: largest(repo => -Date.parse(repo.created_at)),
    recentlyUpdated: largest(repo => Date.parse(repo.updated_at)),
    languages: languageDistribution(repositories)
  };
}
