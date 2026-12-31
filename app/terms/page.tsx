import { DocumentPage, DocumentBlock } from "@/components/ui/document-page";
export const metadata = { title: "Terms | GitPluse" };
export default function Terms() {
  return <DocumentPage title="Terms" description="Guidelines for using GitPluse.">
    <DocumentBlock title="Using badges"><p>You may embed public badges in your README. Please use the service responsibly and avoid requests that disrupt availability.</p></DocumentBlock>
    <DocumentBlock title="Scores"><p>Scores summarize sampled public metadata. They do not certify identity, ability or trustworthiness.</p></DocumentBlock>
    <DocumentBlock title="Availability"><p>GitPluse depends on GitHub and hosting providers. Data may be delayed or unavailable, and scoring may change.</p></DocumentBlock>
    <DocumentBlock title="About the project"><p>GitPluse is a project by <strong>josiahsmejkal</strong>.</p></DocumentBlock>
  </DocumentPage>;
}
