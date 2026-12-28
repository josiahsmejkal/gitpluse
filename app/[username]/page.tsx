<<<<<<< HEAD
import { permanentRedirect } from "next/navigation";
export default async function LegacyProfile({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  permanentRedirect("/u/" + encodeURIComponent(username));
=======
import { notFound } from "next/navigation";
import { Nav } from "@/components/brand";
import { Copy } from "@/components/copy";
import { getProfile } from "@/lib/profile";
export const dynamic = "force-dynamic";
export default async function ProfilePage({params}:{params:Promise<{username:string}>}) {
  const {username}=await params;
  let profile;
  try { profile=await getProfile(username); } catch { return <div className="shell"><Nav/><main className="profile"><h1>GitHub is temporarily unavailable</h1><p className="muted">Please try again later.</p><a href="/">Return home</a></main></div>; }
  if(!profile) notFound();
  const {user,score,years,licensed,sampled,stars,date}=profile;
  return <div className="shell"><Nav/><main className="profile">
    <section className="card"><div className="identity"><img className="avatar" src={user.avatar_url} alt="" width="72" height="72"/><div><h1>{user.name || user.login}</h1><a className="muted" href={user.html_url}>@{user.login} ↗</a></div></div>
      <p className="muted">Public profile analyzed on {date}</p>
      <div className="row"><strong>GitPulse score</strong><span className="accent" style={{fontSize:30,fontWeight:800}}>{score}/100</span></div>
      <img className="badge" style={{marginTop:16}} src={`/api/badge/${user.login}`} alt={`GitPulse score ${score} out of 100`}/>
    </section>
    <section className="card"><h2>Embed your badge</h2><p className="muted">Paste this Markdown into your GitHub README.</p><Copy username={user.login}/></section>
    <section className="card"><h2>How your score is calculated</h2><p className="muted">Repositories: {user.public_repos} · Account age: {years.toFixed(1)} years · Licensed: {licensed}/{sampled} sampled originals · Stars: {stars}</p><p className="muted">Up to 40 points for public repositories, 20 for account age, 20 for license coverage, and 20 for stars. Repository details use up to 100 recently updated public repositories, excluding forks.</p></section>
  </main></div>;
>>>>>>> c7190b96957c225c5349e334736abb6005685b34
}
