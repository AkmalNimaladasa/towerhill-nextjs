import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/components/seo";
import { site } from "@/content/site";

export const metadata = pageMeta({ title: "Terms and Conditions", description: `Terms for using the ${site.name} website and enquiring about classes.`, path: "/terms/" });

export default function Terms() {
  return (
    <LegalPage title="Terms and conditions" path="/terms/" updated="2 December 2026">
      <h2>Using this website</h2>
      <p>This website gives information about {site.name}&rsquo;s classes and lets you send enquiries. Information may change; schedules and fees are confirmed in writing when you enquire.</p>
      <h2>Enquiries are not enrolments</h2>
      <p>Sending a registration message is an enquiry. A place is confirmed only when the institute confirms it directly with you.</p>
      <h2>Fees and payments</h2>
      <p>Fees are shared on enquiry for each programme and format. Payment terms, refunds and cancellations are explained by the institute before you enrol. [TODO: owner to add the institute&rsquo;s fee, refund and attendance policy.]</p>
      <h2>Free trial session</h2>
      <p>The free 30-minute online trial is offered so that students can judge whether the teaching suits them. There is no obligation to enrol.</p>
      <h2>Content</h2>
      <p>Study guides on this site are general guidance. Photographs and materials belong to the institute and may not be reused without permission.</p>
      <h2>Contact</h2>
      <p>{site.contact.email}, {site.contact.phones[0].display}.</p>
    </LegalPage>
  );
}
