import { ContributionDay } from "./streak";

type Calendar = { contributionCalendar: { totalContributions: number; weeks: Array<{ contributionDays: Array<{ date: string; contributionCount: number }> }> } };

export async function fetchContributionHistory(username: string, accessToken: string) {
  const query = `
    query($login:String!, $from:DateTime!, $to:DateTime!) {
      user(login:$login) {
        createdAt
        contributionsCollection(from:$from,to:$to) {
          contributionCalendar {
            totalContributions
            weeks { contributionDays { date contributionCount } }
          }
        }
      }
    }`;
  const now = new Date();
  const created = new Date("2010-01-01T00:00:00Z");
  const days: ContributionDay[] = [];
  let cursor = new Date(now);
  while (cursor > created) {
    const to = new Date(cursor);
    const from = new Date(cursor);
    from.setUTCFullYear(from.getUTCFullYear() - 1);
    if (from < created) from.setTime(created.getTime());
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { login: username, from: from.toISOString(), to: to.toISOString() } }),
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`GitHub GraphQL request failed (${response.status}).`);
    const payload = await response.json() as { data?: { user?: { createdAt?: string; contributionsCollection?: Calendar } }; errors?: Array<{ message?: string }> };
    if (payload.errors?.length) throw new Error(payload.errors.map((error) => error.message).join("; "));
    const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) throw new Error("GitHub contribution data was unavailable.");
    for (const week of calendar.weeks) {
      for (const day of week.contributionDays) days.push({ date: day.date, count: day.contributionCount });
    }
    const accountCreated = payload.data?.user?.createdAt ? new Date(payload.data.user.createdAt) : created;
    if (accountCreated > created) created.setTime(accountCreated.getTime());
    cursor = from;
  }
  return days;
}
