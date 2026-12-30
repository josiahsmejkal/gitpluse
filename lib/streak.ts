export type ContributionDay = { date: string; count: number };
export type StreakResult = {
  currentStreak: number;
  longestStreak: number;
  lastContributionDate: string | null;
  totalContributions: number;
};

export const milestones = [
  { days: 365, label: "Trophy", icon: "🏆" },
  { days: 100, label: "Crown", icon: "👑" },
  { days: 60, label: "Century", icon: "💯" },
  { days: 30, label: "Lightning", icon: "⚡" },
  { days: 10, label: "Fire", icon: "🔥" },
  { days: 7, label: "Seedling", icon: "🌱" },
  { days: 1, label: "Green", icon: "🟢" },
] as const;

export function getMilestone(days: number) {
  return milestones.find((item) => days >= item.days) ?? { days: 0, label: "Starter", icon: "○" };
}

export function getNextMilestone(days: number) {
  return [...milestones].reverse().find((item) => days < item.days);
}

export function calculateStreak(days: ContributionDay[]): StreakResult {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const dateMap = new Map(sorted.map((day) => [day.date, day.count]));
  let longest = 0;
  let running = 0;
  let previous: string | null = null;
  let lastContributionDate: string | null = null;
  let totalContributions = 0;

  for (const day of sorted) {
    totalContributions += day.count;
    if (day.count > 0) lastContributionDate = day.date;
    const consecutive = previous && Math.round((Date.parse(day.date) - Date.parse(previous)) / 86_400_000) === 1;
    running = day.count > 0 ? (consecutive ? running + 1 : 1) : 0;
    longest = Math.max(longest, running);
    previous = day.date;
  }

  const today = new Date().toISOString().slice(0, 10);
  const cursor = new Date(today);
  if ((dateMap.get(today) ?? 0) === 0) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let current = 0;
  while ((dateMap.get(cursor.toISOString().slice(0, 10)) ?? 0) > 0) {
    current += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return { currentStreak: current, longestStreak: longest, lastContributionDate, totalContributions };
}
