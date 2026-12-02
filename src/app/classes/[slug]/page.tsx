import Link from "next/link";
import Image from "@/components/Img";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { pageMeta, JsonLd, abs } from "@/components/seo";
import { programmes, getProgramme } from "@/content/programmes";
import { getTeacher } from "@/content/faculty";
import { site, fullAddress } from "@/content/site";
import { faqs } from "@/content/faqs";
import { FaqList } from "@/components/FaqList";
import { WhatsAppIcon, WhatsAppLink } from "@/components/WhatsAppLink";
import { programmeEnquiry } from "@/lib/whatsapp";
import { TrackView } from "@/components/TrackView";
import { Magnetic } from "@/components/Magnetic";

export const dynamicParams = false;
export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProgramme((await params).slug);
  if (!p) return {};
  const where = p.format === "Online" ? "online across Sri Lanka" : "in Panadura";
  return pageMeta({
    title: `${p.title} Classes ${p.format === "Online" ? "Online" : "in Panadura"}`,
    description: `${p.title} (${p.boards.join(", ")}) taught ${where} by ${site.shortName}. ${p.summary} Free 30-minute trial.`,
    path: `/classes/${p.slug}/`,
  });
}

export default async function ProgrammePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProgramme((await params).slug);
  if (!p) notFound();
  const teacher = getTeacher(p.teacher);
  const related = programmes.filter((x) => x.slug !== p.slug && (x.subject === p.subject || x.level === p.level)).slice(0, 3);
  const facts: [string, string][] = [
    ["Level", p.level],
    ["Exam boards", p.boards.join(", ")],
    ["Format", p.format],
    ["Group size", p.groupSize],
    ["Language", `${p.medium} medium`],
    ["Schedule", p.schedule ?? "Shared on enquiry"],
    ["Fees", p.fee ?? "Shared on enquiry, no hidden charges"],
    ["Status", p.status === "Enrolling" ? "Enrolling now" : "Seasonal: register interest for the next dates"],
  ];

  return (
    <>
      <TrackView event="programme_view" params={{ programme: p.slug, subject: p.subject, level: p.level }} />
      <PageHero
        crumbs={[{ name: "Classes", href: "/classes/" }, { name: p.title, href: `/classes/${p.slug}/` }]}
        title={p.title}
        intro={p.summary}
      >
        <Magnetic>
          <Link href={`/register/?programme=${p.slug}`} className="btn btn-primary">Register for this class</Link>
        </Magnetic>
        <WhatsAppLink message={programmeEnquiry(p.title)} location={`programme_${p.slug}`} className="btn btn-ghost-dark">
          <WhatsAppIcon /> Ask a question
        </WhatsAppLink>
      </PageHero>

      <section className="section-y">
        <div className="container-x grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-graphite measure">
              {p.description.map((d) => <p key={d}>{d}</p>)}
            </div>
            <h2 className="mt-16 text-title font-semibold text-midnight">What students will be able to do</h2>
            <ul className="mt-6 space-y-4">
              {p.outcomes.map((o) => (
                <li key={o} className="flex gap-4 text-lg leading-relaxed">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-midnight text-chalk"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                  {o}
                </li>
              ))}
            </ul>
            {teacher && (
              <div className="mt-16 flex flex-wrap items-center gap-6 rounded-[1.75rem] bg-paper p-6 sm:p-8">
                {teacher.photo && (
                  <div className="relative h-20 w-20 overflow-hidden rounded-full bg-tower">
                    <Image src="/images/ashfaque-portrait.webp" alt="" fill sizes="80px" className="duo object-cover" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate">Taught by</p>
                  <p className="font-display text-xl font-semibold text-midnight">{teacher.name}</p>
                  <p className="text-quiet text-sm">{teacher.credentials.slice(0, 2).join(", ")}</p>
                </div>
                <Link href={teacher.lead ? "/about/tutor/" : `/faculty/${teacher.slug}/`} className="btn btn-ghost-light">Profile</Link>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.75rem] bg-midnight p-7 text-chalk sm:p-9">
              <h2 className="font-display text-title font-semibold">Class details</h2>
              <dl className="mt-6 divide-y divide-white/10">
                {facts.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
                    <dt className="text-mist">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/register/?programme=${p.slug}`} className="btn btn-primary mt-8 w-full">Book the free trial</Link>
              <p className="mt-4 text-sm text-mist">
                {p.format === "Online" ? "Online via video call." : `At ${fullAddress()} or the seminar hall in Pallimulla.`}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Before you register</h2>
          <FaqList items={faqs.filter((f) => f.group === "Registration" || f.q.startsWith("Can I try"))} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-y">
          <div className="container-x">
            <h2 className="text-title font-semibold text-midnight">Related classes</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/classes/${r.slug}/`} className="block h-full rounded-[1.5rem] p-6 ring-1 ring-graphite/15 transition hover:ring-graphite/40">
                    <p className="font-display text-xl font-semibold text-midnight">{r.title}</p>
                    <p className="text-quiet mt-2">{r.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: p.title,
          description: [p.summary, ...p.description].join(" "),
          url: abs(`/classes/${p.slug}/`),
          inLanguage: "en",
          educationalLevel: p.level,
          provider: { "@type": "EducationalOrganization", name: site.name, sameAs: abs("/") },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: p.format === "Online" ? "online" : "onsite",
            ...(p.format !== "Online" ? { location: { "@type": "Place", name: site.name, address: fullAddress() } } : {}),
            instructor: teacher ? { "@type": "Person", name: teacher.name } : undefined,
          },
          ...(p.fee ? { offers: { "@type": "Offer", price: p.fee, priceCurrency: "LKR", category: "Paid" } } : {}),
        }}
      />
    </>
  );
}
