import Link from "next/link";
import { Dock } from "@/components/social/dock";
import { authorUrl } from "@/lib/site-links";
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <Dock/>
      <div className="footer-links"><nav aria-label="Footer"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/support">Support</Link></nav>
        <p>Made by <strong><a href={authorUrl}>josiahsmejkal</a></strong><br/>Not made or endorsed by GitHub.</p>
      </div>
    </div>
  </footer>;
}
