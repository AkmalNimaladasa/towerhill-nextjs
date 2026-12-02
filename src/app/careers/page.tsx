import Image from "@/components/Img";
import { PageHero } from "@/components/PageHero";
import { pageMeta, JsonLd, abs } from "@/components/seo";
import { FaqList } from "@/components/FaqList";
import { TeacherApplicationForm } from "@/components/forms/TeacherApplicationForm";
import { site } from "@/content/site";
import type { Faq } from "@/content/faqs";
import { openings } from "@/content/careers";
import { ApplyLink } from "@/components/ApplyLink";

export const metadata = pageMeta({
  title: "Teaching Vacancies in Panadura: Join Tower Hill",
  description: "Now hiring an Edexcel IGCSE Chemistry tutor. Teach science, maths, psychology or O/L subjects at Tower Hill Educational Institute in Panadura or online, and apply on WhatsApp.",
  path: "/careers/",
});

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
      <PageHero crumbs={[{ name: "Careers", href: "/careers/" }]} title="Teach at Tower Hill" intro={<>Tower Hill is growing its teaching team for online international-syllabus classes and in-person seminars in Panadura. Now hiring: an Edexcel IGCSE Chemistry tutor.</>}>
        <a href="#edexcel-igcse-chemistry-tutor" className="btn btn-primary">See the open role</a>
        <a href="#apply" className="btn btn-ghost-dark">Apply now</a>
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
              <ul className="space-y-6">
                {openings.map((o) => (
                  <li key={o.slug} id={o.slug} className="scroll-mt-28 rounded-[1.75rem] bg-white p-7 ring-1 ring-graphite/10 sm:p-10">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-title font-semibold text-midnight">{o.title}</h3>
                        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-graphite">
                          <span>{o.typeLabel}</span>
                          <span>{o.board} {o.level}</span>
                          <span>{o.format}</span>
                        </p>
                      </div>
                      <span className="rounded-full bg-success/10 px-3 py-1 text-sm font-semibold text-success">Now hiring</span>
                    </div>
                    <p className="measure mt-5 leading-relaxed text-graphite">{o.summary}</p>
                    <div className="mt-8 grid gap-8 md:grid-cols-2">
                      <div>
                        <h4 className="font-semibold text-midnight">What you&rsquo;ll do</h4>
                        <ul className="mt-3 space-y-2">
                          {o.responsibilities.map((r) => (
                            <li key={r} className="flex gap-3 leading-relaxed text-graphite">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crescent" aria-hidden="true" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-midnight">What we&rsquo;re looking for</h4>
                        <ul className="mt-3 space-y-2">
                          {o.requirements.map((r) => (
                            <li key={r} className="flex gap-3 leading-relaxed text-graphite">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tower" aria-hidden="true" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <ApplyLink role={`${o.board} ${o.level} ${o.subject}`} className="btn btn-primary mt-9">
                      Apply for this role
                    </ApplyLink>
                  </li>
                ))}
                <li className="px-2 text-slate">
                  Teach another subject? <a href="#apply" className="font-semibold text-tower underline">Send a general application.</a>
                </li>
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
            description: [o.summary, "Responsibilities: " + o.responsibilities.join("; ") + ".", "Requirements: " + o.requirements.join("; ") + "."].join(" "),
            datePosted: o.posted,
            ...(o.validThrough ? { validThrough: o.validThrough } : {}),
            employmentType: o.type,
            directApply: true,
            applicantLocationRequirements: { "@type": "Country", name: "Sri Lanka" },
            hiringOrganization: { "@type": "Organization", name: site.name, sameAs: abs("/") },
            jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", streetAddress: site.locations.main.street, addressLocality: site.locations.main.city, addressRegion: site.locations.main.region, addressCountry: "LK" } },
            jobLocationType: "TELECOMMUTE",
          }))}
        />
      )}
    </>
  );
}
