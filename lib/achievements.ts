type AchievementProfile = { login: string; public_repos: number; followers: number };
type AchievementRepository = { name: string; stargazers_count: number; description?: string | null };

export type Achievement = {
  id: string; title: string; description: string; current: number; target: number; earned: boolean;
};

export function getAchievements(profile: AchievementProfile, repositories: AchievementRepository[]): Achievement[] {
  const stars = repositories.reduce((total, repo) => total + repo.stargazers_count, 0);
  const milestones = [
    { id: "starter", title: "Repository Starter", description: "Publish your first repository.", current: profile.public_repos, target: 1 },
    { id: "master", title: "Repository Master", description: "Publish 25 public repositories.", current: profile.public_repos, target: 25 },
    { id: "readme", title: "Profile Storyteller", description: "Create a profile repository.", current: repositories.some(repo => repo.name.toLowerCase() === profile.login.toLowerCase()) ? 1 : 0, target: 1 },
    { id: "stars", title: "100 Stars Club", description: "Collect 100 stars across sampled repositories.", current: stars, target: 100 },
    { id: "community", title: "Community Builder", description: "Reach 25 followers.", current: profile.followers, target: 25 },
    { id: "documented", title: "Repository Curator", description: "Describe 10 sampled repositories.", current: repositories.filter(repo => repo.description?.trim()).length, target: 10 }
  ];
  return milestones.map(item => ({ ...item, earned: item.current >= item.target }));
}
