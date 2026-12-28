import Link from "next/link";
import { Brand } from "@/components/ui/brand";
export function DocumentPage({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return <div className="document-shell"><header className="landing-nav"><Brand/><Link href="/">Home</Link></header>
    <main className="document-page" id="main-content" tabIndex={-1}><Link className="back-link" href="/">← Back to GitPulse</Link><h1>{title}</h1><p className="document-lead">{description}</p>{children}</main></div>;
}
export function DocumentBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="document-block"><h2>{title}</h2>{children}</section>;
}
