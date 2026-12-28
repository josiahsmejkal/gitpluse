
import { renderBadge } from "@/lib/badge";
import { getProfile } from "@/lib/profile";

export async function GET(_request: Request, { params }: { params: Promise<{ username: string }> }) {
  try {
    const profile = await getProfile((await params).username);
    if (!profile) return new Response("User not found", { status: 404 });

    return new Response(renderBadge(profile.score), {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=900"
      }
    });
  } catch {
    return new Response("GitHub data unavailable", { status: 503 });
  }
}
