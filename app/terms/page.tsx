<<<<<<< HEAD
import { DocumentPage, DocumentBlock } from "@/components/ui/document-page";
=======
import { DocumentPage, DocumentBlock } from "@/components/document-page";
>>>>>>> c7190b96957c225c5349e334736abb6005685b34
export const metadata = { title: "Terms | GitPulse" };
export default function Terms() {
  return <DocumentPage title="Terms" description="Guidelines for using GitPulse.">
    <DocumentBlock title="Using badges"><p>You may embed public badges in your README. Please use the service responsibly and avoid requests that disrupt availability.</p></DocumentBlock>
    <DocumentBlock title="Scores"><p>Scores summarize sampled public metadata. They do not certify identity, ability or trustworthiness.</p></DocumentBlock>
    <DocumentBlock title="Availability"><p>GitPulse depends on GitHub and hosting providers. Data may be delayed or unavailable, and scoring may change.</p></DocumentBlock>
    <DocumentBlock title="About the project"><p>GitPulse is a project by josiahsmejkal.</p></DocumentBlock>
  </DocumentPage>;
}
