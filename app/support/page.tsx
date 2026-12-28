<<<<<<< HEAD
import { DocumentPage, DocumentBlock } from "@/components/ui/document-page";
=======
import { DocumentPage, DocumentBlock } from "@/components/document-page";
>>>>>>> c7190b96957c225c5349e334736abb6005685b34
export const metadata = { title: "Support | GitPulse" };
export default function Support() {
  const email = process.env.SUPPORT_EMAIL;
  return <DocumentPage title="Support" description="Help with profiles and README badges.">
    <DocumentBlock title="Generate a badge"><p>Visit <a href="/">the homepage</a>, select Generate your badge and enter a GitHub username. Copy the Markdown from the report into your README.</p></DocumentBlock>
    <DocumentBlock title="Profile not found"><p>Check the username and make sure the GitHub account exists.</p></DocumentBlock>
    <DocumentBlock title="Badge not loading"><p>Check the badge URL in your browser. If GitHub data is temporarily unavailable, try again later. GitHub needs a publicly deployed URL to display your badge.</p></DocumentBlock>
    <DocumentBlock title="Understanding scores"><p>Scores use repository count, account age, license coverage and stars. The profile report explains the calculation.</p></DocumentBlock>
    {email && <DocumentBlock title="Contact"><p><a href={`mailto:${email}`}>{email}</a></p></DocumentBlock>}
  </DocumentPage>;
}
