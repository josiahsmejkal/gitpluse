import { Dock } from "@/components/dock";
import { authorUrl } from "@/lib/site-links";
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <Dock/>
      <div className="footer-links"><nav aria-label="Footer"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/support">Support</a></nav>
        <p>Made by <a href={authorUrl}>josiahsmejkal</a><br/>Not made or endorsed by GitHub.</p>
      </div>
    </div>
  </footer>;
}
