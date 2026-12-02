import Image from "@/components/Img";
import { PageHero } from "@/components/PageHero";
import { pageMeta, JsonLd, abs } from "@/components/seo";
import { FaqList } from "@/components/FaqList";
import { TeacherApplicationForm } from "@/components/forms/TeacherApplicationForm";
import { site, fullAddress } from "@/content/site";
import type { Faq } from "@/content/faqs";

export const metadata = pageMeta({
  title: "Teaching Vacancies in Panadura: Join Tower Hill",
  description: "Teach science, maths, psychology or O/L subjects at Tower Hill Educational Institute in Panadura or online. Send a short application on WhatsApp.",
  path: "/careers/",
});

/** TODO: add real openings here. Each one is listed on the page and gets JobPosting structured data. */
const openings: { title: string; subject: string; format: string; type: "PART_TIME" | "FULL_TIME" | "CONTRACTOR"; description: string; posted: string }[] = [];

const reasons = [
  { t: "Small groups", d: "Teach students you get to know, online or in Panadura, rather than packed halls." },
  { t: "International and local syllabuses", d: "Cambridge, Edexcel and AQA alongside English-medium O/L programmes." },
  { t: "Seminar series", d: "Specialist teachers join final seminar series for their own subjects, as five teachers did in 2024." },
  { t: "A director who teaches", d: "Work alongside Ashfaque Anasdeen, who teaches classes himself." },
];

const recruitFaqs: Faq[] = [
  { group: "Teachers", q: "Do I need a teaching qualification?", a: "A degree or diploma in your subject is expected. A teaching qualification and classroom experience strengthen your application." },
  { group: "Teachers", q: "Can I teach online only?", a: "Yes. Many international-syllabus classes run online. Say so in the format field." },
  { group: "Teachers", q: "How do I send my CV?", a: "Add a link to your CV or portfolio in the form (Google Drive, LinkedIn or a website). The institute will ask for documents directly if you are shortlisted." },
  { group: "Teachers", q: "What happens after I apply?", a: "The institute replies on WhatsApp. Shortlisted teachers are invited to a conversation and a short demonstration lesson." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Careers", href: "/careers/" }]} title="Teach at Tower Hill" intro={<>Tower Hill is growing its teaching team for online international-syllabus classes and in-person seminars in Panadura.</>}>
        <a href="#apply" className="btn btn-primary">Apply now</a>
      </PageHero>

      <section className="section-y">
        <div className="container-x grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Why teachers join</h2>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {reasons.map((r) => (
                <div key={r.t}>
                  <dt className="font-display text-xl font-semibold text-midnight">{r.t}</dt>
                  <dd className="text-quiet mt-2 leading-relaxed">{r.d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src="/images/seminar-class-2.webp" alt="A Tower Hill lecturer teaching a seminar class" fill sizes="(min-width:1024px) 38vw, 92vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Open positions</h2>
          </div>
          <div>
            {openings.length === 0 ? (
              <div className="rounded-[1.75rem] bg-white p-8 ring-1 ring-graphite/10">
                <p className="font-display text-title font-semibold text-midnight">No advertised vacancies right now</p>
                <p className="text-quiet mt-3 leading-relaxed">
                  General applications are welcome at any time, especially from teachers of the subjects Tower Hill offers: biology, chemistry,
                  physics, mathematics and psychology, and O/L subjects for seminar series. Applications are kept on file for new groups.
                </p>
                <a href="#apply" className="btn btn-ghost-light mt-6">Send a general application</a>
              </div>
            ) : (
              <ul className="divide-y divide-graphite/15 border-y border-graphite/15">
                {openings.map((o) => (
                  <li key={o.title} className="py-6">
                    <h3 className="font-display text-xl font-semibold text-midnight">{o.title}</h3>
                    <p className="text-quiet mt-1">{o.subject}, {o.format}</p>
                    <p className="mt-3 leading-relaxed">{o.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section id="apply" className="on-dark section-y scroll-mt-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-chalk">Apply in five minutes</h2>
            <p className="text-quiet mt-5 max-w-md leading-relaxed">Fill in the form, review it, and send it from your own WhatsApp. Nothing is stored on this website.</p>
            <div className="mt-12">
              <FaqList items={recruitFaqs} tone="dark" />
            </div>
          </div>
          <TeacherApplicationForm />
        </div>
      </section>

      {openings.length > 0 && (
        <JsonLd
          data={openings.map((o) => ({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: o.title,
            description: o.description,
            datePosted: o.posted,
            employmentType: o.type,
            hiringOrganization: { "@type": "Organization", name: site.name, sameAs: abs("/") },
            jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", streetAddress: fullAddress(), addressCountry: "LK" } },
          }))}
        />
      )}
    </>
  );
}
