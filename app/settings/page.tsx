import Link from "next/link";
import { ThemeSelector } from "@/components/theme/theme-selector";
import { Nav } from "@/components/ui/brand";

export default function SettingsPage() {
  return <div className="document-shell"><Nav/>
    <main className="document-page" id="main-content" tabIndex={-1}>
      <Link className="back-link" href="/dashboard">← Dashboard</Link>
      <h1>Settings</h1>
      <p className="document-lead">Choose how GitPluse looks on this device.</p>
      <section className="panel settings-panel"><ThemeSelector/></section>
    </main>
  </div>;
}
