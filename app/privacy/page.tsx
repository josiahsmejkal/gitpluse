import Link from "next/link";
import { DocumentPage, DocumentBlock } from "@/components/ui/document-page";
export const metadata = { title: "Privacy | GitPulse" };
export default function Privacy() {
  return <DocumentPage title="Privacy" description="How GitPulse uses public profile information.">
    <DocumentBlock title="Public GitHub data"><p>GitPulse requests public profile and repository metadata from GitHub, including usernames, avatars, account age, repository counts, licenses and stars.</p></DocumentBlock>
    <DocumentBlock title="Public reports"><p>Anyone can request a profile report or badge by username. Embedded badges may be viewed wherever the README is public.</p></DocumentBlock>
    <DocumentBlock title="Storage and providers"><p>This version does not require an account or store reports in a database. Public data may be cached for 15 minutes. GitHub and hosting providers may process request information under their own policies.</p></DocumentBlock>
    <DocumentBlock title="Questions"><p>Visit <Link href="/support">Support</Link> for help.</p></DocumentBlock>
  </DocumentPage>;
}
