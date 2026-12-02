import Image from "@/components/Img";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/components/seo";
import { Timeline } from "@/components/Timeline";
import { Counter } from "@/components/Counter";
import { milestones, verifiedFacts, examResults, testimonials } from "@/content/record";

export const metadata = pageMeta({
  title: "Results & Achievements",
  description: "Tower Hill Educational Institute's verified record: seminars, scholarships, student milestones and exam results, sourced from the institute's own public posts.",
  path: "/results/",
});

export default function ResultsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Results & record", href: "/results/" }]}
        title="The record, and where it comes from"
        intro="Everything on this page is taken from Tower Hill's own public posts. Nothing is estimated or rounded up."
      />

      <section className="section-y">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
            {verifiedFacts.map((f) => (
              <div key={f.label} className="flex flex-col">
                <dt className="order-2 mt-3 max-w-[22ch] leading-snug text-graphite">{f.label}</dt>
                <dd className="order-1 font-display text-[clamp(2.8rem,2rem+3vw,4.5rem)] font-bold leading-none tracking-[-0.04em] text-midnight">
                  <Counter value={f.value} suffix={f.suffix} />
                </dd>
                <dd className="order-3 mt-1 text-sm text-slate">Source: {f.source}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Milestones</h2>
            <p className="text-quiet mt-5 max-w-sm leading-relaxed">Seminars, scholarships and celebrations from 2017 to today.</p>
          </div>
          <Timeline items={milestones} />
        </div>
      </section>

      <section className="on-dark section-y">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-chalk">Examination results</h2>
            {examResults.length === 0 ? (
              <p className="text-quiet measure mt-6 text-lg leading-relaxed">
                Tower Hill is collecting results directly from students and parents, with their permission. They will be published here,
                with initials only for students under 18, once each one is confirmed.
              </p>
            ) : (
              <table className="mt-8 w-full text-left">
                <thead className="text-sm text-mist">
                  <tr><th className="py-2">Year</th><th>Exam</th><th>Subject</th><th>Result</th><th>Student</th></tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {examResults.map((r) => (
                    <tr key={r.year + r.student + r.subject}><td className="num py-3">{r.year}</td><td>{r.exam}</td><td>{r.subject}</td><td className="font-semibold text-ember">{r.result}</td><td>{r.student}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
            {testimonials.length > 0 && (
              <ul className="mt-12 space-y-8">
                {testimonials.map((t) => (
                  <li key={t.quote}>
                    <blockquote className="font-display text-2xl font-medium leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                    <p className="mt-3 text-mist">{t.name}, {t.relation}</p>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-quiet mt-8">
              A past or present student? <Link href="/contact/" className="text-chalk underline">Share your result with the institute.</Link>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[1.75rem]">
              <Image src="/images/seminar-class-1.webp" alt="O/L students taking notes during the final science seminar" fill sizes="(min-width:1024px) 44vw, 92vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.75rem]">
              <Image src="/images/seminar-slide.webp" alt="Slide titled Last few weeks before Exam?" fill sizes="22vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.75rem]">
              <Image src="/images/batch22-cake.webp" alt="Farewell cake for the 2022 O/L batch" fill sizes="22vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x flex flex-wrap items-end justify-between gap-8">
          <h2 className="max-w-[18ch] text-[length:var(--text-headline)] font-semibold text-midnight">Be part of the next chapter</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/register/" className="btn btn-primary">Register for a class</Link>
            <Link href="/classes/" className="btn btn-ghost-light">Browse classes</Link>
          </div>
        </div>
      </section>
    </>
  );
}
