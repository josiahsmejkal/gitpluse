import { permanentRedirect } from "next/navigation";
export default async function LegacyProfile({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  permanentRedirect("/u/" + encodeURIComponent(username));
}
