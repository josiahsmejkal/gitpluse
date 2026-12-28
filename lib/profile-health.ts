type HealthProfile = {
  login: string; avatar_url?: string | null; bio?: string | null; company?: string | null;
  blog?: string | null; location?: string | null; twitter_username?: string | null; email?: string | null;
};

export function evaluateProfileHealth(profile: HealthProfile, repositories: { name: string }[], pinnedCount?: number) {
  const checks: { label: string; complete: boolean; suggestion: string }[] = [
    { label: "Avatar", complete: !!profile.avatar_url, suggestion: "Choose a recognizable profile picture." },
    { label: "Bio", complete: !!profile.bio?.trim(), suggestion: "Add a short bio describing your work." },
    { label: "Company", complete: !!profile.company?.trim(), suggestion: "Add your organization or employer if relevant." },
    { label: "Website", complete: !!profile.blog?.trim(), suggestion: "Link your portfolio or personal website." },
    { label: "Location", complete: !!profile.location?.trim(), suggestion: "Add a location if you want it public." },
    { label: "Twitter / X", complete: !!profile.twitter_username?.trim(), suggestion: "Add a social handle if useful." },
    { label: "Public email", complete: !!profile.email?.trim(), suggestion: "Add a contact email only if you want it public." },
    { label: "Profile README", complete: repositories.some(repo => repo.name.toLowerCase() === profile.login.toLowerCase()),
      suggestion: "Create a public repository named after your GitHub username with a README." }
  ];
  if (pinnedCount !== undefined) checks.push({
    label: "Pinned repositories", complete: pinnedCount > 0, suggestion: "Pin a repository that represents your work."
  });
  return {
    completed: checks.filter(check => check.complete).map(check => check.label),
    missing: checks.filter(check => !check.complete).map(check => check.label),
    suggestions: checks.filter(check => !check.complete).map(check => check.suggestion),
    percentage: Math.round(checks.filter(check => check.complete).length / checks.length * 100),
    unavailable: pinnedCount === undefined ? ["Pinned repositories"] : []
  };
}
