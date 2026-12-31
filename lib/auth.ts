import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import type { GitHubProfile } from "@auth/core/providers/github";
import type { JWT } from "next-auth/jwt";
import { getDatabaseUrl, getDb } from "@/lib/db";
import { encryptToken } from "@/lib/token-encryption";

const useLocalOAuth =
  process.env.NODE_ENV !== "production" ||
  process.env.AUTH_URL?.startsWith("http://localhost") === true;
const githubClientId = useLocalOAuth
  ? process.env.AUTH_GITHUB_ID_LOCAL ?? process.env.AUTH_GITHUB_ID ?? process.env.GITHUB_ID
  : process.env.AUTH_GITHUB_ID ?? process.env.GITHUB_ID;
const githubClientSecret = useLocalOAuth
  ? process.env.AUTH_GITHUB_SECRET_LOCAL ?? process.env.AUTH_GITHUB_SECRET ?? process.env.GITHUB_SECRET
  : process.env.AUTH_GITHUB_SECRET ?? process.env.GITHUB_SECRET;

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      username?: string;
      profileUrl?: string;
      accessToken?: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    username?: string;
    profileUrl?: string;
    accessToken?: string;
  }

  type _JWT = JWT;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  basePath: "/api/auth",
  trustHost: true,
  providers: [
    GitHub({
      clientId: githubClientId,
      clientSecret: githubClientSecret,
      authorization: { params: { scope: "read:user user:email public_repo" } },
    }),
  ],
  callbacks: {
    async jwt({ token, profile, account }) {
      if (account?.access_token) {
        token.accessToken = account.access_token;
        const username = profile && (profile as unknown as GitHubProfile).login;
        if (username && getDatabaseUrl()) {
          try {
            const sql = getDb();
            await sql`insert into gitpulse_users (username, github_user_id, access_token_encrypted, updated_at)
              values (${username}, ${account.providerAccountId ?? null}, ${encryptToken(account.access_token)}, now())
              on conflict (username) do update set
                github_user_id = excluded.github_user_id,
                access_token_encrypted = excluded.access_token_encrypted,
                updated_at = now()`;
          } catch (error) {
            console.error("GitPluse OAuth account could not be stored.", error);
          }
        }
      }
      if (profile) {
        const githubProfile = profile as unknown as GitHubProfile;
        token.username = githubProfile.login;
        token.profileUrl = githubProfile.html_url;
      }

      return token;
    },
    async session({ session, token }) {
      session.user.username = token.username;
      session.user.profileUrl = token.profileUrl;
      session.user.accessToken = token.accessToken;
      return session;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith(baseUrl)) {
        const destination = new URL(url);
        return destination.origin === baseUrl ? destination.toString() : `${baseUrl}/dashboard`;
      }

      return `${baseUrl}/dashboard`;
    },
  },
});
