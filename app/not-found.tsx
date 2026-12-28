import Link from "next/link";
import { Nav } from "@/components/ui/brand";
export default function NotFound(){return <div className="shell"><Nav/><main className="profile" id="main-content" tabIndex={-1}><h1>Profile not found</h1><p className="muted">Check the GitHub username and try again.</p><Link className="accent" href="/">Return home →</Link></main></div>}
