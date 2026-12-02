import Image from "@/components/Img";
import Link from "next/link";
import { pageMeta, JsonLd, personSchema, Breadcrumbs } from "@/components/seo";
import { lead } from "@/content/faculty";
import { Timeline } from "@/components/Timeline";
import { Magnetic } from "@/components/Magnetic";
import { programmes } from "@/content/programmes";

export const metadata = pageMeta({
  title: "Ashfaque Anasdeen: Science & Psychology Tutor, Panadura",
  description:
    "Meet Ashfaque Anasdeen, director of Tower Hill Educational Institute: BSc in Psychology, Diploma in Counselling, 8+ years teaching IGCSE, GCSE, A-Level and O/L science.",
  path: "/about/tutor/",
});

export default function TutorPage() {
  const taught = programmes.filter((p) => p.teacher === lead.slug);
  return (
    <>
      <JsonLd data={personSchema()} />
      <section className="on-dark relative overflow-hidden pt-[4.5rem]">
        <div className="container-x grid gap-12 pb-0 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:pt-14">
          <div className="pb-16 lg:pb-24 [animation:rise_.9s_var(--ease-out-expo)_both]">
            <Breadcrumbs items={[{ name: "About", href: "/about/institute/" }, { name: "The tutor", href: "/about/tutor/" }]} />
            <h1 className="mt-10 font-display text-[length:var(--text-display)] font-bold leading-[0.94] tracking-[-0.03em] text-chalk">
              Ashfaque
              <br />
              Anasdeen
            </h1>
            <p className="mt-6 text-xl text-ember">{lead.role}, Tower Hill Educational Institute</p>
            <p className="text-quiet measure mt-6 text-lg leading-relaxed">{lead.bio[0]}</p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] self-end overflow-hidden rounded-t-[12rem] bg-tower">
            <Image src={lead.photo!} alt="Ashfaque Anasdeen in a dark shirt and tie" fill priority fetchPriority="high" sizes="(min-width:1024px) 30rem, 90vw" className="duo object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/50 via-transparent to-transparent mix-blend-multiply" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Qualifications</h2>
            <ul className="mt-8 space-y-5">
              {lead.credentials.map((c) => (
                <li key={c} className="border-b border-graphite/15 pb-5 text-lg text-graphite">{c}</li>
              ))}
            </ul>
            <p className="text-quiet mt-5 text-sm">As printed on the institute&rsquo;s posters, {lead.source}.</p>
          </div>
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">How he teaches</h2>
            <p className="measure mt-8 text-lg leading-relaxed text-graphite">{lead.bio[1]}</p>
            <ul className="mt-10 space-y-8">
              {lead.philosophy?.map((ph) => (
                <li key={ph} className="font-display text-[clamp(1.35rem,1.1rem+1vw,1.9rem)] font-medium leading-snug tracking-[-0.02em] text-midnight">
                  {ph}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-dark section-y">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[length:var(--text-headline)] font-semibold text-chalk">Career at Tower Hill</h2>
            <p className="text-quiet mt-5 max-w-sm leading-relaxed">From the first students in 2017 to online international-syllabus classes.</p>
          </div>
          <Timeline items={lead.timeline!.map((t) => ({ date: t.year, title: t.title, detail: t.detail }))} tone="dark" />
        </div>
      </section>

      {(lead.message || lead.quote) && (
        <section className="section-y">
          <div className="container-x">
            {lead.message ? (
              <figure className="max-w-4xl">
                <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">A message to students and parents</h2>
                <blockquote className="mt-8 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.4rem)] font-medium leading-snug text-graphite">
                  <p>{lead.message}</p>
                </blockquote>
                <figcaption className="mt-6 text-slate">{lead.name}</figcaption>
              </figure>
            ) : (
              <figure className="relative max-w-5xl">
                <svg aria-hidden="true" viewBox="0 0 64 48" className="h-12 w-16 text-crescent">
                  <path fill="currentColor" d="M0 48V28C0 12 8 3 24 0l3 6C17 9 13 15 13 22h11v26H0Zm37 0V28C37 12 45 3 61 0l3 6c-10 3-14 9-14 16h11v26H37Z" />
                </svg>
                <blockquote className="mt-8 font-display text-[clamp(1.9rem,1.2rem+2.8vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-midnight">
                  <p>{lead.quote!.text}</p>
                </blockquote>
                <figcaption className="mt-8 text-lg text-slate">
                  <span className="font-semibold text-graphite">{lead.quote!.author}</span>, <cite className="not-italic">{lead.quote!.source}</cite>
                </figcaption>
              </figure>
            )}
          </div>
        </section>
      )}

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className="text-title font-semibold text-midnight">Classes taught by Ashfaque</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {taught.map((p) => (
              <li key={p.slug}>
                <Link href={`/classes/${p.slug}/`} className="chip hover:bg-midnight hover:text-chalk">{p.title}</Link>
              </li>
            ))}
          </ul>
          <Magnetic className="mt-12">
            <Link href="/register/" className="btn btn-primary !px-7">Book a free trial with Ashfaque</Link>
          </Magnetic>
        </div>
      </section>
    </>
  );
}
