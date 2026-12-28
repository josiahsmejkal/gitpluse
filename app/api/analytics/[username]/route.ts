import { getPublicAnalytics } from "@/lib/github/analytics";
import { PublicGitHubError } from "@/lib/github/github";

export async function GET(_request: Request, { params }: { params: Promise<{ username: string }> }) {
  try {
    return Response.json(await getPublicAnalytics((await params).username), {
      headers: { "Cache-Control": "public, max-age=300, s-maxage=900" }
    });
  } catch (error) {
    if (error instanceof PublicGitHubError) {
      return Response.json({ error: error.message, resetAt: error.resetAt }, { status: error.status });
    }
    return Response.json({ error: "GitHub data is temporarily unavailable." }, { status: 503 });
  }
}
