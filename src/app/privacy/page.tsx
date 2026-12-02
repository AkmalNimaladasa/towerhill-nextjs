import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/components/seo";
import { site } from "@/content/site";

export const metadata = pageMeta({ title: "Privacy Notice", description: `How ${site.name} handles personal information from enquiries and applications.`, path: "/privacy/" });

export default function Privacy() {
  return (
    <LegalPage title="Privacy notice" path="/privacy/" updated="2 December 2026">
      <h2>Who we are</h2>
      <p>{site.name}, {site.locations.main.street}, {site.locations.main.area}, {site.locations.main.city}, Sri Lanka. Contact: {site.contact.email}.</p>
      <h2>What this website collects</h2>
      <p>
        This website does not store the details you type into its forms. The registration, contact and teacher application forms build a
        message inside your browser and open it in WhatsApp (or your email app). The institute receives your details only if you choose to
        send that message.
      </p>
      <h2>Information about students under 18</h2>
      <p>
        We ask only for what we need to reply: names, a contact number, grade, subject and preferred class. We recommend that a parent or
        guardian sends the enquiry for students under 18. We do not publish students&rsquo; names, photos or results without permission.
      </p>
      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and arrange a trial session or enrolment.</li>
        <li>To consider teacher applications.</li>
        <li>We never sell your information or use it for unrelated marketing.</li>
      </ul>
      <h2>Analytics and cookies</h2>
      <p>
        If analytics is enabled, it runs only after you accept the consent banner. It measures page visits and button clicks, such as
        &ldquo;opened the registration form&rdquo;. It never receives names, phone numbers, schools or messages.
      </p>
      <h2>Third-party services</h2>
      <p>
        WhatsApp (Meta), Google Maps (only when you choose to load the map) and, if enabled, Google Analytics or Meta Pixel each have their
        own privacy policies.
      </p>
      <h2>Your choices</h2>
      <p>You can ask us to see, correct or delete the information you have sent us by contacting {site.contact.email} or {site.contact.phones[0].display}.</p>
      <p>This notice is intended to support compliance with Sri Lanka&rsquo;s Personal Data Protection Act, No. 9 of 2022.</p>
    </LegalPage>
  );
}
