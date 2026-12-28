import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import type { GitHubProfile } from "@auth/core/providers/github";
import type { JWT } from "next-auth/jwt";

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
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  basePath: "/api/auth",
  trustHost: true,
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID ?? process.env.GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET ?? process.env.GITHUB_SECRET,
    }),
  ],
  callbacks: {
    async jwt({ token, profile, account }) {
      if (account?.access_token) {
        token.accessToken = account.access_token;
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
