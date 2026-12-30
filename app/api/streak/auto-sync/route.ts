import { auth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { syncUserStreak } from "@/lib/sync-streak";
import { encryptToken } from "@/lib/token-encryption";

export async function POST(request: Request) {
  const session = await auth();
  const username = session?.user?.username;
  if (!session?.user || !username) return Response.json({ error: "Authentication required." }, { status: 401 });
  const body = await request.json() as { enabled?: boolean };
  if (typeof body.enabled !== "boolean") return Response.json({ error: "enabled must be boolean." }, { status: 400 });
  const sql = getDb();
  if (session.user.accessToken) {
    await sql`insert into gitpulse_users (username,access_token_encrypted,updated_at)
      values (${username},${encryptToken(session.user.accessToken)},now())
      on conflict (username) do update set
        access_token_encrypted=excluded.access_token_encrypted,
        updated_at=now()`;
  }
  await sql`update gitpulse_users set auto_sync=${body.enabled},updated_at=now() where username=${username}`;
  await sql`insert into gitpulse_readme_integrations (username,enabled,updated_at)
    values (${username},${body.enabled},now()) on conflict (username) do update set enabled=excluded.enabled,updated_at=now()`;
  if (body.enabled && session.user.accessToken) await syncUserStreak(username, session.user.accessToken);
  return Response.json({ enabled: body.enabled });
}
