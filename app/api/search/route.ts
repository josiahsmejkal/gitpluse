import { fetchPublicGitHub, PublicGitHubError } from "@/lib/github/github";

type SearchResult = { login: string; avatar_url: string; html_url: string };
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (!/^[a-zA-Z0-9-]{2,39}$/.test(query)) return Response.json({ users: [] });
  try {
    const result = await fetchPublicGitHub<{ items: SearchResult[] }>(
      `/search/users?q=${encodeURIComponent(query + " in:login")}&per_page=6`
    );
    return Response.json({ users: result.items.map(({ login, avatar_url, html_url }) => ({ login, avatar_url, html_url })) });
  } catch (error) {
    const status = error instanceof PublicGitHubError && error.resetAt ? 429 : 503;
    return Response.json({ users: [], error: "Search is temporarily unavailable." }, { status });
  }
}
