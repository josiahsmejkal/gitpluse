import {
  getAuthenticatedGitHubProfile,
  getAuthenticatedGitHubRepositories,
  getPinnedRepositories,
  getPublicGitHubData,
  type GitHubProfile,
  type GitHubRepository,
} from "@/lib/github";
import { analyzeRepositories } from "@/lib/repositories";
import { calculateScore } from "@/lib/score";

export type ProfileAnalysis = {
  profile: GitHubProfile;
  repositories: GitHubRepository[];
  analysis: ReturnType<typeof analyzeRepositories>;
  health: {
    completed: string[];
    missing: string[];
    percentage: number;
  };
};

export async function getProfileAnalysis(username: string, accessToken?: string): Promise<ProfileAnalysis> {
  const [profile, repositories, pinnedRepositories] = await Promise.all([
    getAuthenticatedGitHubProfile(username, accessToken),
    getAuthenticatedGitHubRepositories(accessToken, username),
    getPinnedRepositories(accessToken, username),
  ]);

  const normalizedUsername = profile.login.toLowerCase();
  const checks = [
    ["Avatar", Boolean(profile.avatar_url)],
    ["Bio", Boolean(profile.bio?.trim())],
    ["Website", Boolean(profile.blog?.trim())],
    ["Company", Boolean(profile.company?.trim())],
    ["Location", Boolean(profile.location?.trim())],
    ["Twitter", Boolean(profile.twitter_username?.trim())],
    ["README repository", repositories.some((repo) =>
      repo.name.toLowerCase() === normalizedUsername &&
      repo.description?.toLowerCase().includes("profile"),
    ) || repositories.some((repo) => repo.name.toLowerCase() === normalizedUsername)],
    ["Pinned repositories", pinnedRepositories.length > 0],
  ] as const;

  const completed = checks.filter(([, passed]) => passed).map(([name]) => name);
  const missing = checks.filter(([, passed]) => !passed).map(([name]) => name);

  return {
    profile,
    repositories,
    analysis: analyzeRepositories(repositories),
    health: {
      completed,
      missing,
      percentage: Math.round((completed.length / checks.length) * 100),
    },
  };
}

export async function getProfile(username: string) {
  const data = await getPublicGitHubData(username);
  if (!data) return null;

  return {
    user: data.user,
    ...calculateScore(data.user, data.repositories),
    date: new Date().toISOString().slice(0, 10),
  };
}
