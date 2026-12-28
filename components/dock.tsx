import { authorUrl } from "@/lib/site-links";
import { DockMotion } from "@/components/dock-motion";

type SocialName = "GitHub" | "LinkedIn" | "Instagram" | "Gmail" | "Portfolio";

function SocialIcon({ name }: { name: SocialName }) {
  if (name === "GitHub") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.33 1.08 2.9.83.09-.64.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.99c.85 0 1.7.11 2.5.34 1.9-1.3 2.74-1.03 2.74-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.69 0 3.84-2.33 4.68-4.56 4.93.36.31.68.92.68 1.86v2.58c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>;
  if (name === "LinkedIn") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.3 3.6a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6ZM3.4 9.8h3.8V21H3.4Zm6.2 0h3.7v1.5h.1c.5-1 1.8-1.8 3.6-1.8 3.8 0 4.5 2.4 4.5 5.6V21h-3.8v-5.2c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9.6Z"/></svg>;
  if (name === "Instagram") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>;
  if (name === "Gmail") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="M3 9h18m-14-2.5h.1m3 0h.1m-3 9 3-3-3-2m7 5h3"/></svg>;
}

export function Dock() {
  const socials: { name: SocialName; href?: string }[] = [
    { name: "GitHub", href: authorUrl },
    { name: "LinkedIn", href: process.env.SOCIAL_LINKEDIN_URL || "https://linkedin.com/in/josiah-smejkal" },
    { name: "Instagram", href: process.env.SOCIAL_INSTAGRAM_URL || "https://www.instagram.com/x.smejkal/" },
    { name: "Gmail", href: `mailto:${process.env.SOCIAL_EMAIL || "josiahsmejkal@gmail.com"}` },
    { name: "Portfolio", href: process.env.SOCIAL_PORTFOLIO_URL || "https://josiahsmejkal.in" }
  ];
  return <DockMotion>
    {socials.map(({name,href})=><span className="social-key" key={name}>
      {href
        ? <a className="social-button" href={href} aria-label={name} target={name === "Gmail" ? undefined : "_blank"} rel={name === "Gmail" ? undefined : "noopener noreferrer"}><SocialIcon name={name}/></a>
        : <span className="social-button social-unconnected" aria-label={`${name} not connected`}><SocialIcon name={name}/></span>}
      <span className="social-tooltip" aria-hidden="true">{name}{!href && " · Not connected"}</span>
    </span>)}
  </DockMotion>;
}
