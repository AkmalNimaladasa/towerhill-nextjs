import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/components/seo";
import { posts } from "@/content/posts";

export const metadata = pageMeta({
  title: "Study Resources: Exam Guides, Study Techniques & Parent Advice",
  description: "Free study guides from Tower Hill Educational Institute: O/L science preparation, exam board advice for parents, and managing exam anxiety.",
  path: "/resources/",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function ResourcesPage() {
  const [first, ...rest] = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero crumbs={[{ name: "Resources", href: "/resources/" }]} title="Study guides for students and parents" intro="Practical advice on exam preparation, study habits and choosing the right syllabus." />
      <section className="section-y !pt-14">
        <div className="container-x">
          <Link href={`/resources/${first.slug}/`} className="group grid gap-8 rounded-[2rem] bg-midnight p-8 text-chalk sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="text-sm text-ember">{first.category}</p>
              <h2 className="mt-3 text-[length:var(--text-headline)] font-semibold leading-[1.02] group-hover:text-ember">{first.title}</h2>
            </div>
            <div>
              <p className="leading-relaxed text-mist">{first.description}</p>
              <p className="num mt-4 text-sm text-mist">{fmt(first.date)}, {first.readMinutes} min read</p>
            </div>
          </Link>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link href={`/resources/${p.slug}/`} className="group block h-full rounded-[2rem] p-8 ring-1 ring-graphite/15 transition hover:ring-graphite/40 sm:p-10">
                  <p className="text-sm text-crescent-ink">{p.category}</p>
                  <h2 className="mt-3 font-display text-title font-semibold text-midnight group-hover:text-crescent-ink">{p.title}</h2>
                  <p className="text-quiet mt-3 leading-relaxed">{p.description}</p>
                  <p className="num mt-5 text-sm text-slate">{fmt(p.date)}, {p.readMinutes} min read</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
