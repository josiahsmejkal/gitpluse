import { fetchPublicOrganizations, fetchPublicProfile } from "./profile";
import { fetchPublicRepositories } from "./repositories";
import { repositoryStatistics } from "./statistics";

export async function getPublicAnalytics(username: string) {
  const [profile, repositories, organizations] = await Promise.all([
    fetchPublicProfile(username),
    fetchPublicRepositories(username),
    fetchPublicOrganizations(username)
  ]);
  return {
    profile, repositories, organizations,
    statistics: repositoryStatistics(repositories),
    // Public REST profile data does not provide pinned repositories or contributions.
    coverage: { repositoryLimit: 500, pinnedAvailable: false, contributionsAvailable: false }
  };
}
