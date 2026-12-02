import Link from "next/link";
import Image from "@/components/Img";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { HeroStage } from "@/components/three/HeroStage";
import { Magnetic } from "@/components/Magnetic";
import { Counter } from "@/components/Counter";
import { FaqList } from "@/components/FaqList";
import { MapEmbed } from "@/components/MapEmbed";
import { WhatsAppIcon, WhatsAppLink } from "@/components/WhatsAppLink";
import { site, fullAddress } from "@/content/site";
import { programmes } from "@/content/programmes";
import { verifiedFacts } from "@/content/record";
import { faqs } from "@/content/faqs";
import { lead } from "@/content/faculty";
import { pageMeta, JsonLd, personSchema } from "@/components/seo";

export const metadata = pageMeta({
  title: `${site.name} | IGCSE, A-Level & O/L Classes in Panadura`,
  description:
    "Cambridge, Edexcel and AQA biology, chemistry, physics, maths and psychology classes, plus English-medium O/L science in Keselwatta, Panadura. Book a free 30-minute trial.",
  path: "/",
});

const heroSubjects = [
  { id: "biology", label: "Biology" },
  { id: "chemistry", label: "Chemistry" },
  { id: "physics", label: "Physics" },
  { id: "mathematics", label: "Maths" },
  { id: "psychology", label: "Psychology" },
];

const method = [
  { t: "Free trial session", d: "Thirty minutes online to see whether the teaching style suits the student, before any commitment." },
  { t: "Find the gaps", d: "We identify the topics and question types where marks are being lost." },
  { t: "Teach to the specification", d: "Lessons follow the student's own board and syllabus, in the language its mark scheme rewards." },
  { t: "Practise like the exam", d: "Past and model questions under time, reviewed the same day." },
  { t: "Arrive calm", d: "Study planning and practical ways to manage exam anxiety, from a tutor trained in counselling." },
];

export default function Home() {
  const featured = programmes.slice(0, 7);
  return (
    <>
      <JsonLd data={personSchema()} />

      {/* Hero */}
      <section className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_75%_40%,#163274_0%,#0c1a3a_45%,#070f24_100%)]">
        <HeroStage />
        <div className="pointer-events-none relative z-10 md:mt-auto">
          <div className="container-x pb-28 pt-[calc(5.5rem+72vw)] sm:pt-[32rem] md:pb-20 md:pt-40">
            <div className="pointer-events-auto max-w-[44rem]">
              <h1 className="font-display text-[length:var(--text-display)] font-bold leading-[0.94] tracking-[-0.03em] text-chalk [animation:rise_1.1s_var(--ease-out-expo)_both]">
                Clear science.
                <br />
                Calm exams.
              </h1>
              <p className="text-quiet mt-6 max-w-[36rem] text-lg leading-relaxed sm:text-xl [animation:rise_1.1s_.12s_var(--ease-out-expo)_both]">
                Cambridge, Edexcel and AQA classes for IGCSE, GCSE and A-Level, and English-medium O/L science in Panadura. Taught by
                psychology graduate Ashfaque Anasdeen, with Tower Hill students since 2017.
              </p>
              <div className="mt-9 flex flex-wrap gap-3 [animation:rise_1.1s_.22s_var(--ease-out-expo)_both]">
                <Magnetic>
                  <Link href="/register/" className="btn btn-primary !px-6">
                    Book a free 30-minute trial
                  </Link>
                </Magnetic>
                <Link href="/classes/" className="btn btn-ghost-dark">
                  Explore classes
                </Link>
              </div>
              <nav aria-label="Classes by subject" className="mt-10 [animation:rise_1.1s_.32s_var(--ease-out-expo)_both]">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] text-mist">
                  {heroSubjects.map((s) => (
                    <li key={s.id}>
                      <Link href={`/classes/?subject=${s.id}`} className="link-underline hover:text-chalk">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
        <p className="pointer-events-none absolute bottom-8 right-28 z-10 hidden text-sm text-mist/80 lg:block">Click an object in the orbit to open its classes</p>
      </section>

      {/* Positioning */}
      <section className="section-y">
        <div className="container-x">
          <p className="max-w-[30ch] font-display text-[length:var(--text-headline)] font-semibold leading-[1.04] tracking-[-0.035em] text-midnight">
            A small institute in Keselwatta with one aim: students who understand the subject and feel in control of the exam.
          </p>
          <dl className="mt-16 grid gap-10 sm:grid-cols-3">
            <div>
              <dt className="font-display text-title font-semibold text-midnight">Three exam boards</dt>
              <dd className="text-quiet mt-2 leading-relaxed">Cambridge, Pearson Edexcel and AQA at IGCSE, GCSE and AS/A-Level, plus the local O/L syllabus.</dd>
            </div>
            <div>
              <dt className="font-display text-title font-semibold text-midnight">Small by design</dt>
              <dd className="text-quiet mt-2 leading-relaxed">Online small groups or one-to-one lessons, and in-person seminars in Panadura.</dd>
            </div>
            <div>
              <dt className="font-display text-title font-semibold text-midnight">Taught in English</dt>
              <dd className="text-quiet mt-2 leading-relaxed">Every class, seminar and resource is in English, matching how students are examined.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Tutor */}
      <section className="on-dark section-y relative overflow-hidden">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-full border border-tower/70" aria-hidden="true" />
            <div className="absolute -inset-6 rounded-full border-[3px] border-transparent border-r-crescent border-t-crescent/60 rotate-12" aria-hidden="true" />
            <div className="relative aspect-square overflow-hidden rounded-full bg-tower">
              <Image src="/images/ashfaque-portrait.webp" alt="Portrait of Ashfaque Anasdeen, director of Tower Hill Educational Institute" fill sizes="(min-width:1024px) 28rem, 80vw" className="duo object-cover" />
            </div>
          </div>
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold leading-none text-chalk">Ashfaque Anasdeen</h2>
            <p className="mt-3 text-lg text-ember">Director and lead lecturer</p>
            <p className="text-quiet measure mt-6 text-lg leading-relaxed">
              A psychology graduate with a diploma in counselling, Ashfaque teaches the sciences, maths and psychology, and pays as much
              attention to how a student studies as to what they study. His seminars combine model questions and past-paper analysis with
              study planning and practical ways to reduce exam anxiety.
            </p>
            <ul className="mt-8 grid gap-3 text-chalk sm:grid-cols-2">
              {lead.credentials.slice(0, 3).map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crescent" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            <Link href="/about/tutor/" className="btn btn-ghost-dark mt-10">
              Read his story <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured classes as an index */}
      <section className="section-y">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-[16ch] text-[length:var(--text-headline)] font-semibold text-midnight">Classes for every stage from Grade 8 to A-Level</h2>
            <Link href="/classes/" className="btn btn-ghost-light">
              See all classes and filters
            </Link>
          </div>
          <ul className="mt-14 border-t border-graphite/15">
            {featured.map((p) => (
              <li key={p.slug} className="border-b border-graphite/15">
                <Link href={`/classes/${p.slug}/`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 sm:grid-cols-[1.2fr_1fr_auto] sm:py-7">
                  <span className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.4rem)] font-semibold leading-tight tracking-[-0.03em] text-midnight transition-colors duration-300 group-hover:text-crescent-ink">
                    {p.title}
                  </span>
                  <span className="text-quiet order-3 col-span-2 sm:order-none sm:col-span-1">{p.summary}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-graphite/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:bg-midnight group-hover:text-chalk group-hover:ring-midnight">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Verified record */}
      <section className="on-dark section-y">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <figure className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem]">
              <Image src="/images/seminar-class-2.webp" alt="Ashfaque Anasdeen teaching a full classroom during the final science seminar" fill sizes="(min-width:1024px) 44vw, 92vw" className="object-cover" />
            </div>
            <figcaption className="text-quiet mt-4 text-sm">Final Science Seminar for the O/L 2022 batch, May 2023.</figcaption>
          </figure>
          <div className="flex flex-col justify-center">
            <h2 className="text-[length:var(--text-headline)] font-semibold text-chalk">A record you can check</h2>
            <p className="text-quiet measure mt-5 text-lg leading-relaxed">
              Every number on this site comes from the institute&rsquo;s own public posts. Exam results will be added as they are verified with
              students and parents.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10">
              {verifiedFacts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-display text-[clamp(2.6rem,2rem+2vw,3.75rem)] font-bold leading-none tracking-[-0.04em] text-chalk">
                    <Counter value={f.value} suffix={f.suffix} />
                  </dd>
                  <dd className="text-quiet mt-3 max-w-[22ch] leading-snug" aria-hidden="true">{f.label}</dd>
                </div>
              ))}
            </dl>
            <Link href="/results/" className="btn btn-ghost-dark mt-12 self-start">
              See the full record
            </Link>
          </div>
        </div>
      </section>

      {/* Method: a real sequence, so it is numbered */}
      <section className="section-y">
        <div className="container-x">
          <h2 className="max-w-[18ch] text-[length:var(--text-headline)] font-semibold text-midnight">How a student moves from first lesson to exam day</h2>
          <ol className="mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            {method.map((m, i) => (
              <li key={m.t} className="relative md:pt-10">
                <span className="num font-display text-5xl font-bold tracking-[-0.04em] text-crescent-ink md:absolute md:top-0">{i + 1}</span>
                <span aria-hidden="true" className="absolute left-12 right-0 top-[1.4rem] hidden h-px bg-graphite/15 md:block" />
                <h3 className="mt-3 font-display text-xl font-semibold text-midnight md:mt-12">{m.t}</h3>
                <p className="text-quiet mt-2 leading-relaxed">{m.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Story */}
      <section className="section-y bg-paper">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="order-2 lg:order-1">
            <h2 className="max-w-[16ch] text-[length:var(--text-headline)] font-semibold text-midnight">The Batch of &rsquo;22 left their mark, literally</h2>
            <p className="text-quiet measure mt-6 text-lg leading-relaxed">
              Before their O/L exams, the 2022 batch pressed their painted thumbprints into a single heart and framed it for the institute.
              Students who had given full commitment received certificates of excellence. It is the kind of class Tower Hill is built for:
              small enough that every student is known.
            </p>
            <p className="text-quiet measure mt-4 text-lg leading-relaxed">
              Many of them come back every year, because the annual Ifthar is open to every Tower Hill student since 2017.
            </p>
            <Link href="/about/institute/" className="btn btn-ghost-light mt-9">
              Life at the institute
            </Link>
          </div>
          <div className="order-1 grid grid-cols-[1.25fr_1fr] gap-4 lg:order-2">
            <div className="relative row-span-2 aspect-[3/4] overflow-hidden rounded-[1.75rem]">
              <Image src="/images/batch22-frame.webp" alt="Framed heart of coloured thumbprints from the Batch of '22" fill sizes="(min-width:1024px) 28vw, 55vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.75rem]">
              <Image src="/images/batch22-thumbprints.webp" alt="Students adding painted thumbprints to the batch card" fill sizes="(min-width:1024px) 20vw, 40vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.75rem]">
              <Image src="/images/ifthar-2023-board.webp" alt="Tower Hill Institute Ifthar Programme board" fill sizes="(min-width:1024px) 20vw, 40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Enrolment & parents */}
      <section className="on-dark section-y">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-chalk">Enrolling now</h2>
            <ul className="mt-10 space-y-8">
              <li>
                <p className="font-display text-title font-semibold text-chalk">Online IGCSE, GCSE and A-Level classes</p>
                <p className="text-quiet mt-2 leading-relaxed">Biology, chemistry, physics, maths and psychology. Join any time after a free trial session.</p>
              </li>
              <li>
                <p className="font-display text-title font-semibold text-chalk">O/L science seminars and revision</p>
                <p className="text-quiet mt-2 leading-relaxed">Run each season before the O/L exam in Panadura. Register your interest to hear the next dates first.</p>
              </li>
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/register/" className="btn btn-primary">Register for a class</Link>
              <WhatsAppLink location="home_enrol" message={`Hello! Could you tell me the next class and seminar dates at ${site.name}?`}>
                <WhatsAppIcon /> Ask about dates
              </WhatsAppLink>
            </div>
          </div>
          <div className="rounded-[2rem] bg-white/[0.04] p-8 ring-1 ring-white/10 sm:p-10">
            <h2 className="font-display text-title font-semibold text-chalk">For parents</h2>
            <ul className="mt-6 space-y-5 text-chalk/90">
              {[
                "A free 30-minute trial, so you can judge the fit before paying anything.",
                "Classes follow your child's own exam board and syllabus.",
                "Small groups or one-to-one, never a crowded lecture hall.",
                "A director trained in psychology and counselling, who teaches study habits and exam calm.",
                "Fees explained clearly on enquiry, with no account or sign-up needed.",
              ].map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crescent" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Find us in Keselwatta</h2>
            <p className="mt-6 flex gap-3 text-lg text-graphite">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-crescent-ink" aria-hidden="true" />
              {fullAddress()}
            </p>
            <p className="mt-3 flex gap-3 text-lg text-graphite">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-crescent-ink" aria-hidden="true" />
              <span>
                <a className="num link-underline" href={`tel:${site.contact.phones[0].tel}`}>{site.contact.phones[0].display}</a>
                {" or "}
                <a className="num link-underline" href={`tel:${site.contact.phones[1].tel}`}>{site.contact.phones[1].display}</a>
              </span>
            </p>
            <Link href="/contact/" className="btn btn-ghost-light mt-9">Contact and directions</Link>
          </div>
          <MapEmbed className="aspect-[4/3] sm:aspect-[16/10]" />
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Questions parents ask first</h2>
            <Link href="/faq/" className="btn btn-ghost-light mt-8">All questions</Link>
          </div>
          <FaqList items={faqs.filter((f) => f.group !== "Teachers").slice(0, 6)} schema />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="on-dark relative overflow-hidden">
        <svg aria-hidden="true" viewBox="0 0 600 600" className="absolute -right-48 top-1/2 h-[44rem] w-[44rem] -translate-y-1/2 opacity-80 sm:-right-24">
          <path d="M410 75 A250 250 0 0 1 470 485" fill="none" stroke="#f26a1b" strokeWidth="4" strokeLinecap="round" />
          <circle cx="300" cy="300" r="250" fill="none" stroke="#1e3f86" strokeWidth="1.5" />
        </svg>
        <div className="container-x relative py-28 sm:py-36">
          <h2 className="max-w-[14ch] font-display text-[length:var(--text-display)] font-bold leading-[0.95] tracking-[-0.04em] text-chalk">
            Start with thirty free minutes.
          </h2>
          <p className="text-quiet mt-6 max-w-xl text-lg leading-relaxed">
            Tell us the subject and grade. We&rsquo;ll reply on WhatsApp with a trial time, the schedule and fees.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/register/" className="btn btn-primary !px-7">Register in under two minutes</Link>
            </Magnetic>
            <Link href="/classes/" className="btn btn-ghost-dark">Compare classes</Link>
          </div>
        </div>
      </section>
    </>
  );
}
