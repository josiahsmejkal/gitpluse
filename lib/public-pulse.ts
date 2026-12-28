import { fetchPublicProfile } from "./github/profile";
import { fetchPublicRepositories } from "./github/repositories";
import { calculatePulseScore } from "./pulse-score";

export async function getPublicPulseProfile(username: string) {
  const [user, repositories] = await Promise.all([
    fetchPublicProfile(username), fetchPublicRepositories(username)
  ]);
  const originals = repositories.filter(repo => !repo.fork);
  return {
    user, repositories: originals,
    ...calculatePulseScore(user, originals),
    years: Math.max(0, (Date.now() - Date.parse(user.created_at)) / 31557600000),
    licensed: originals.filter(repo => repo.license).length,
    sampled: originals.length,
    stars: originals.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    date: new Date().toISOString().slice(0, 10)
  };
}
