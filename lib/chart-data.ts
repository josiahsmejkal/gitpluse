export type ChartRepository = {
  language: string | null; stargazers_count: number; forks_count: number;
  created_at: string; updated_at: string; fork?: boolean;
};

export function buildChartData(repositories: ChartRepository[], now = new Date()) {
  const languages = new Map<string, number>();
  const stars = [0, 0, 0, 0];
  let forks = 0;
  for (const repo of repositories) {
    if (repo.language) languages.set(repo.language, (languages.get(repo.language) ?? 0) + 1);
    const count = repo.stargazers_count;
    stars[count === 0 ? 0 : count < 10 ? 1 : count < 100 ? 2 : 3]++;
    if (repo.fork) forks++;
  }
  const months = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11 + index, 1));
    return { key: date.toISOString().slice(0, 7), label: date.toLocaleDateString("en", { month: "short", timeZone: "UTC" }) };
  });
  let cumulative = repositories.filter(repo => repo.created_at.slice(0, 7) < months[0].key).length;
  const timeline = months.map(month => {
    const created = repositories.filter(repo => repo.created_at.startsWith(month.key)).length;
    cumulative += created;
    return { month: month.label, created, total: cumulative,
      updated: repositories.filter(repo => repo.updated_at.startsWith(month.key)).length };
  });
  return {
    languages: [...languages].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 8),
    stars: ["0", "1–9", "10–99", "100+"].map((name, index) => ({ name, count: stars[index] })),
    forks: [{ name: "Original", count: repositories.length - forks }, { name: "Forked", count: forks }],
    timeline
  };
}
