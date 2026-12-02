import Image from "@/components/Img";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/components/seo";
import { site, fullAddress } from "@/content/site";
import { faculty } from "@/content/faculty";

export const metadata = pageMeta({
  title: "About Tower Hill Educational Institute, Keselwatta",
  description:
    "Tower Hill Educational Institute in Keselwatta, Panadura: a small, English-medium institute for science, maths and psychology, with students since 2017.",
  path: "/about/institute/",
});

const standards = [
  { t: "Taught to the syllabus", d: "Lessons follow each student's exam board and specification, and practise in the style of its papers." },
  { t: "Small groups", d: "Online groups stay small, and one-to-one lessons are available for students who need them." },
  { t: "Study skills included", d: "Planning, motivation and exam calm are part of the teaching, not an afterthought." },
  { t: "Clear communication", d: "Schedules and fees are explained on enquiry, in writing, on WhatsApp." },
];

export default function InstitutePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about/institute/" }]}
        title="A place where memories are made"
        intro={<>That line comes from the institute&rsquo;s own farewell poster for its 2022 O/L batch. Tower Hill has taught students in Keselwatta, Panadura since {site.foundedYear}.</>}
      />

      <section className="section-y">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Mission</h2>
            <p className="measure mt-6 text-lg leading-relaxed text-graphite">
              To help every student understand their subjects deeply enough to perform with confidence in the exam hall, and to look after the
              person as well as the grade.
            </p>
          </div>
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Vision</h2>
            <p className="measure mt-6 text-lg leading-relaxed text-graphite">
              To be the institute in Panadura that families recommend for English-medium science, maths and psychology, and to reach
              international-syllabus students anywhere through online classes.
            </p>
            <p className="text-quiet mt-4 text-sm">Draft wording: to be confirmed by the director.</p>
          </div>
        </div>
      </section>

      <section className="on-dark section-y">
        <div className="container-x">
          <h2 className="max-w-[18ch] text-[length:var(--text-headline)] font-semibold text-chalk">The learning environment</h2>
          <div className="mt-14 grid gap-4 md:grid-cols-[1.4fr_1fr]">
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[2rem] md:row-span-2 md:aspect-auto">
              <Image src="/images/seminar-class-3.webp" alt="Students in the institute's classroom with arched windows, facing the lecturer" fill sizes="(min-width:768px) 56vw, 92vw" className="object-cover" />
            </figure>
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src="/images/seminar-projector.webp" alt="Projector displaying the Tower Hill Edu logo" fill sizes="(min-width:768px) 36vw, 92vw" className="object-cover" />
            </figure>
            <div className="rounded-[2rem] bg-white/[0.04] p-8 ring-1 ring-white/10">
              <p className="leading-relaxed text-chalk/90">
                Classes and seminars run at {fullAddress()}, with larger seminars at {site.locations.seminarVenue.name}, Pallimulla. Rooms
                are equipped with a projector, whiteboards and a tripod-mounted camera.
              </p>
              <Link href="/gallery/" className="btn btn-ghost-dark mt-6">View the gallery</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <h2 className="max-w-[18ch] text-[length:var(--text-headline)] font-semibold text-midnight">Teaching standards</h2>
          <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {standards.map((s) => (
              <div key={s.t}>
                <dt className="font-display text-title font-semibold text-midnight">{s.t}</dt>
                <dd className="text-quiet mt-2 leading-relaxed">{s.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Culture and student life</h2>
            <p className="measure mt-6 text-lg leading-relaxed text-graphite">
              Tower Hill is close-knit. Batches hold farewells, committed students receive certificates of excellence, and every year the
              institute hosts a free Ifthar for present and past students. In 2023, more than 100 students came.
            </p>
            <p className="measure mt-4 text-lg leading-relaxed text-graphite">
              Scholarship seminars have turned effort into fee discounts, and final seminar series bring in specialist teachers for other subjects.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src="/images/ifthar-2023-board.webp" alt="Hand-lettered Tower Hill Institute Ifthar Programme board, 2023" fill sizes="(min-width:1024px) 44vw, 92vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Faculty</h2>
            <p className="text-quiet mt-5 max-w-sm leading-relaxed">Led by Ashfaque Anasdeen, with specialist teachers for seminar series.</p>
            <Link href="/faculty/" className="btn btn-ghost-light mt-8">Meet the faculty</Link>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {faculty.map((t) => (
              <li key={t.slug} className="border-b border-graphite/15 pb-5">
                <p className="font-display text-xl font-semibold text-midnight">{t.honorific} {t.name}</p>
                <p className="text-quiet mt-1">{t.subjects.slice(0, 3).join(", ")}{t.subjects.length > 3 ? " and more" : ""}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark section-y">
        <div className="container-x">
          <h2 className="max-w-[20ch] text-[length:var(--text-headline)] font-semibold text-chalk">Where Tower Hill is heading</h2>
          <p className="text-quiet measure mt-6 text-lg leading-relaxed">
            More online international-syllabus groups, a growing teaching team, and a public results record built with students and parents.
            Qualified teachers who share that ambition are welcome to apply.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/careers/" className="btn btn-primary">Teach at Tower Hill</Link>
            <Link href="/register/" className="btn btn-ghost-dark">Register a student</Link>
          </div>
        </div>
      </section>
    </>
  );
}
