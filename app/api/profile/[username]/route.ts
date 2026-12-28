import { getPublicPulseProfile } from "@/lib/public-pulse";
import { PublicGitHubError } from "@/lib/github/github";

export async function GET(_request: Request, { params }: { params: Promise<{ username: string }> }) {
  try {
    const { user, score, grade, breakdown, version, years, licensed, sampled, stars, date } =
      await getPublicPulseProfile((await params).username);
    return Response.json({ user, score, grade, breakdown, version, years, licensed, sampled, stars, date }, {
      headers: { "Cache-Control": "public, max-age=300, s-maxage=900" }
    });
  } catch (error) {
    return Response.json({ error: "GitHub data unavailable" }, { status: error instanceof PublicGitHubError && error.status === 404 ? 404 : 503 });
  }
}
