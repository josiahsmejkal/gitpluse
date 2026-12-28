<<<<<<< HEAD
import { Brand } from "@/components/ui/brand";
import { PixelWordmark } from "@/components/landing/pixel-wordmark";
import { Dock } from "@/components/social/dock";
import { LoginButton } from "@/components/auth/login-button";
=======
import { Brand } from "@/components/brand";
import { Search } from "@/components/search";
import { PixelWordmark } from "@/components/pixel-wordmark";
import { Dock } from "@/components/dock";
>>>>>>> c7190b96957c225c5349e334736abb6005685b34

export default function Home() {
  return <div className="landing">
    <div className="landing-stage">
      <header className="landing-nav"><Brand/><a href="#how-it-works">How it works</a></header>
      <main className="landing-hero">
        <PixelWordmark/>
        <h1>See your GitHub activity<br className="desktop-break"/> at a glance.</h1>
        <p className="landing-lead">Turn your public GitHub profile into a dynamic badge for your README, with a transparent score you can explore.</p>
<<<<<<< HEAD
        <div className="landing-auth"><LoginButton/></div>
=======
        <details className="badge-form">
          <summary>Generate your badge</summary>
          <Search/>
        </details>
>>>>>>> c7190b96957c225c5349e334736abb6005685b34
        <p className="landing-note">Takes a moment. Uses public GitHub data only.</p>
        <a className="hero-link" href="#score">▸ What does the score mean?</a>
        <div className="hero-dock"><Dock/><p>Made by josiahsmejkal</p></div>
      </main>
    </div>
    <section className="landing-info" id="how-it-works">
      <div className="info-copy">
        <h2>Get started</h2>
        <ol><li>Enter a public GitHub username.</li><li>Explore the score and the metrics behind it.</li><li>Copy the badge Markdown into your GitHub README.</li></ol>
      </div>
      <div className="info-copy"><h2>How it works</h2><p>GitPulse looks at public repository counts, account age, license coverage and stars to calculate a score from 0 to 100.</p><p>Each profile has a dynamic SVG badge and a report explaining the score.</p></div>
      <div className="info-copy" id="score"><h2>What the score means</h2><p>The score summarizes public activity. It is a useful signal of repository metadata and does not establish identity or developer skill.</p></div>
      <div className="info-copy"><h2>Who can see your report</h2><p>Profiles and scores are public. Anyone with a GitHub username can open its GitPulse report or badge URL.</p></div>
    </section>
  </div>;
}
