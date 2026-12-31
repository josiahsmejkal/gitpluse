import { getDb } from "./db";
import { decryptToken } from "./token-encryption";
import { fetchContributionHistory } from "./streak-github";
import { calculateStreak, getMilestone } from "./streak";

export async function syncUserStreak(username: string, accessToken?: string) {
  const sql = getDb();
  const started = Date.now();
  let token = accessToken;
  if (!token) {
    const rows = await sql<{ access_token_encrypted: string }[]>`select access_token_encrypted from gitpulse_users where username = ${username}`;
    if (!rows[0]?.access_token_encrypted) throw new Error("GitHub access token is unavailable.");
    token = decryptToken(rows[0].access_token_encrypted);
  }
  const job = await sql<{ id: number }[]>`insert into gitpulse_sync_jobs (username,status) values (${username},'running') returning id`;
  try {
    const days = await fetchContributionHistory(username, token);
    const streak = calculateStreak(days);
    const milestone = getMilestone(streak.currentStreak);
    await sql`insert into gitpulse_streaks
      (username,current_streak,longest_streak,last_contribution_date,total_contributions,milestone,last_sync_at,updated_at)
      values (${username},${streak.currentStreak},${streak.longestStreak},${streak.lastContributionDate},${streak.totalContributions},${milestone.label},now(),now())
      on conflict (username) do update set
        current_streak=excluded.current_streak,longest_streak=excluded.longest_streak,
        last_contribution_date=excluded.last_contribution_date,total_contributions=excluded.total_contributions,
        milestone=excluded.milestone,last_sync_at=excluded.last_sync_at,updated_at=now()`;
    const integration = await sql<{ enabled: boolean }[]>`select enabled from gitpulse_readme_integrations where username=${username}`;
    if (integration[0]?.enabled) await updateProfileReadme(username, token);
    await sql`update gitpulse_sync_jobs set status='success',completed_at=now(),duration_ms=${Date.now() - started} where id=${job[0].id}`;
    return streak;
  } catch (error) {
    await sql`update gitpulse_sync_jobs set status='failed',completed_at=now(),duration_ms=${Date.now() - started},error=${error instanceof Error ? error.message : "Unknown sync error"} where id=${job[0].id}`;
    throw error;
  }

  async function updateProfileReadme(username: string, token: string) {
    const base = `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(username)}/contents/README.md`;
    const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    const response = await fetch(base, { headers, cache: "no-store" });
    if (response.status === 404) return;
    if (!response.ok) throw new Error(`README request failed (${response.status}).`);
    const readme = await response.json() as { sha: string; content: string; encoding: string };
    if (readme.encoding !== "base64") throw new Error("README encoding was unsupported.");
    let content = Buffer.from(readme.content.replace(/\n/g, ""), "base64").toString("utf8");
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gitpluse.vercel.app").replace(/\/$/, "");
    const badge = `[![GitPluse Streak](${siteUrl}/api/streak-badge/${username})](${siteUrl}/u/${username})`;
    const start = "<!-- GITPLUSE:START -->";
    const end = "<!-- GITPLUSE:END -->";
    const oldStart = "<!-- GITPULSE:START -->";
    const oldEnd = "<!-- GITPULSE:END -->";
    if (content.includes(oldStart) && content.includes(oldEnd)) {
      content = content.replace(oldStart, start).replace(oldEnd, end);
    }
    let next: string;
    if (content.includes(start) && content.includes(end)) {
      const pattern = new RegExp(`${start}[\\s\\S]*?${end}`);
      next = content.replace(pattern, `${start}\n\n${badge}\n\n${end}`);
    } else {
      next = `${content.trimEnd()}\n\n${start}\n\n${badge}\n\n${end}\n`;
    }
    const update = await fetch(base, {
      method: "PUT", headers,
      body: JSON.stringify({ message: "Update GitPluse streak badge", content: Buffer.from(next).toString("base64"), sha: readme.sha }),
    });
    if (!update.ok) throw new Error(`README update failed (${update.status}).`);
  }
}
