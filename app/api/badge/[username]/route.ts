<<<<<<< HEAD
import { renderBadge } from "@/lib/badge";
import { getProfile } from "@/lib/profile";

=======
import { getProfile } from "@/lib/profile";
>>>>>>> c7190b96957c225c5349e334736abb6005685b34
export async function GET(_request: Request, { params }: { params: Promise<{ username: string }> }) {
  try {
    const profile = await getProfile((await params).username);
    if (!profile) return new Response("User not found", { status: 404 });
<<<<<<< HEAD
    return new Response(renderBadge(profile.score), {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=900"
      }
    });
  } catch {
    return new Response("GitHub data unavailable", { status: 503 });
  }
=======
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="64" viewBox="0 0 280 64" role="img" aria-label="GitPulse score ${profile.score} out of 100"><rect x="1" y="1" width="278" height="62" rx="12" fill="#111827" stroke="#344154"/><path d="M12 34h10l5-13 7 23 6-15 4 5h8" fill="none" stroke="#5eead4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Verdana,Arial,sans-serif"><text x="64" y="28" font-size="16" font-weight="bold" fill="#f1f5f9">GitPulse</text><text x="64" y="45" font-size="10" fill="#a5b4c7">Public activity</text><text x="263" y="36" text-anchor="end" font-size="18" font-weight="bold" fill="#5eead4">${profile.score}/100</text></g></svg>`;
    return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=900" } });
  } catch { return new Response("GitHub data unavailable", { status: 503 }); }
>>>>>>> c7190b96957c225c5349e334736abb6005685b34
}
