type ScoreProfile = {
  login: string; avatar_url?: string | null; bio?: string | null; blog?: string | null;
  location?: string | null; public_repos: number; followers: number;
};
type ScoreRepository = {
  name: string; description?: string | null; pushed_at?: string | null; stargazers_count: number;
};
export type ScoreBreakdown = { label: string; points: number; max: number; reason: string };

export function calculatePulseScore(profile: ScoreProfile, repositories: ScoreRepository[], now = Date.now()) {
  const profileFields = [profile.avatar_url, profile.bio, profile.blog, profile.location].filter(value => value?.trim()).length;
  const profilePoints = profileFields * 5;
  const repoPoints = Math.round(Math.min(profile.public_repos, 10) / 10 * 25);
  const latestPush = Math.max(0, ...repositories.map(repo => repo.pushed_at ? Date.parse(repo.pushed_at) || 0 : 0));
  const days = latestPush ? Math.max(0, (now - latestPush) / 86_400_000) : Infinity;
  const activityPoints = days <= 30 ? 20 : days <= 90 ? 15 : days <= 180 ? 10 : days <= 365 ? 5 : 0;
  const hasReadme = repositories.some(repo => repo.name.toLowerCase() === profile.login.toLowerCase());
  const described = repositories.filter(repo => repo.description?.trim()).length;
  const readmePoints = (hasReadme ? 10 : 0) + (repositories.length ? Math.round(described / repositories.length * 5) : 0);
  const stars = repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const communityPoints = Math.round(Math.min(profile.followers, 100) / 100 * 10 + Math.min(stars, 100) / 100 * 10);
  const breakdown: ScoreBreakdown[] = [
    { label: "Profile", points: profilePoints, max: 20, reason: `${profileFields} of 4 profile fields are filled in.` },
    { label: "Repositories", points: repoPoints, max: 25, reason: `${profile.public_repos} public repositories, capped at 10 for scoring.` },
    { label: "Activity", points: activityPoints, max: 20, reason: Number.isFinite(days) ? `Latest sampled push was ${Math.floor(days)} days ago.` : "No push date found in the sample." },
    { label: "README", points: readmePoints, max: 15, reason: `${hasReadme ? "Profile repository found" : "Profile repository not found in sample"}; ${described} repositories have descriptions.` },
    { label: "Community", points: communityPoints, max: 20, reason: `${profile.followers} followers and ${stars} sampled stars, each capped at 100.` }
  ];
  const score = breakdown.reduce((sum, category) => sum + category.points, 0);
  const grade = score >= 95 ? "A+" : score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";
  return { score, grade, breakdown, version: "1" };
}
