import { Brand } from "@/components/ui/brand";
import { PixelWordmark } from "@/components/landing/pixel-wordmark";
import { Dock } from "@/components/social/dock";
import { LoginButton } from "@/components/auth/login-button";

export default function Home() {
  return <div className="landing">
    <div className="landing-stage">
      <header className="landing-nav"><Brand/><a href="#how-it-works">How it works</a></header>
      <main className="landing-hero" id="main-content" tabIndex={-1}>
        <PixelWordmark/>
        <h1><span data-scroll-line>See your GitHub activity</span><br className="desktop-break"/> <span data-scroll-line>at a glance.</span></h1>
        <p className="landing-lead">Turn your public GitHub profile into a dynamic badge for your README, with a transparent score you can explore.</p>
        <div className="landing-auth"><LoginButton/></div>
        <p className="landing-note">Takes a moment. Uses public GitHub data only.</p>
        <a className="hero-link" href="#score">▸ What does the score mean?</a>
        <div className="hero-dock"><Dock/><p>Made by <strong>josiahsmejkal</strong></p></div>
      </main>
    </div>
    <section className="landing-info" id="how-it-works">
      <div className="info-copy">
        <h2>Get started</h2>
        <ol>
          <li>Sign in with GitHub to open your GitPulse dashboard.</li>
          <li>Explore your score breakdown, achievements, and repository charts.</li>
          <li>Open your public profile from the dashboard to see your badge preview.</li>
          <li>Copy the Markdown and paste it into your GitHub profile README. Save the README to display the badge.</li>
        </ol>
      </div>
      <div className="info-copy"><h2>How it works</h2><p>GitPulse uses public profile and repository data to calculate a score from 0 to 100. The report breaks down points across profile, repositories, activity, README, and community.</p><p>Each profile has a dynamic SVG badge, achievements, and charts to explore.</p></div>
      <div className="info-copy" id="score"><h2>What the score means</h2><p>The score summarizes sampled public metadata. It is a useful signal of repository activity and profile completeness. It does not establish identity or developer skill.</p></div>
      <div className="info-copy"><h2>Who can see your report</h2><p>Profiles and scores are public. Anyone with a GitHub username can open its GitPulse report or badge URL.</p></div>
    </section>
  </div>;
}
