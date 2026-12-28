import { isBadgeTheme, renderBadge } from "@/lib/badge";
import { getPublicPulseProfile } from "@/lib/public-pulse";
import { PublicGitHubError } from "@/lib/github/github";

export async function GET(request: Request, { params }: { params: Promise<{ username: string }> }) {
  try {
    const profile = await getPublicPulseProfile((await params).username);
    const theme = new URL(request.url).searchParams.get("theme");
    return new Response(renderBadge(profile.score, isBadgeTheme(theme) ? theme : "dark"), {
      headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=900" }
    });
  } catch (error) {
    const status = error instanceof PublicGitHubError && error.status === 404 ? 404 : 503;
    return new Response("GitHub data unavailable", { status });
  }
}
