import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { RegistrationForm } from "@/components/forms/RegistrationForm";
import { FaqList } from "@/components/FaqList";
import { pageMeta } from "@/components/seo";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

export const metadata = pageMeta({
  title: "Register for a Class or Free Trial",
  description: `Register with ${site.name} in about a minute. Choose a subject and class, then send your details on WhatsApp to book a free 30-minute trial.`,
  path: "/register/",
});

const next = [
  { t: "Send your details on WhatsApp", d: "The form prepares the message. Nothing is stored on this site." },
  { t: "Get a reply from the institute", d: "With the trial time, class schedule and fees." },
  { t: "Take the free 30-minute trial", d: "Decide whether to enrol once you've met the teacher." },
];

export default function RegisterPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Register", href: "/register/" }]} title="Register for a class" intro="Four short steps. At the end, your details open in WhatsApp, ready to send." />
      <section className="section-y !pt-12">
        <div className="container-x grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div className="relative z-10 -mt-24 sm:-mt-28">
            <Suspense>
              <RegistrationForm />
            </Suspense>
          </div>
          <aside className="space-y-14">
            <div>
              <h2 className="text-title font-semibold text-midnight">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {next.map((n, i) => (
                  <li key={n.t} className="grid grid-cols-[2.5rem_1fr] gap-3">
                    <span className="num grid h-9 w-9 place-items-center rounded-full bg-midnight font-semibold text-chalk">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-midnight">{n.t}</p>
                      <p className="text-quiet mt-1 leading-relaxed">{n.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-title font-semibold text-midnight">Common questions</h2>
              <div className="mt-4">
                <FaqList items={faqs.filter((f) => f.group === "Registration")} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
