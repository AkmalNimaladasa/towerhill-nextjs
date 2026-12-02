import Image from "@/components/Img";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/components/seo";
import { faculty } from "@/content/faculty";
import { Monogram } from "@/components/Monogram";

export const metadata = pageMeta({
  title: "Faculty: Teachers at Tower Hill Educational Institute",
  description: "Meet the teachers of Tower Hill Educational Institute in Panadura: qualifications, subjects and experience.",
  path: "/faculty/",
});

export default function FacultyPage() {
  const [head, ...rest] = faculty;
  return (
    <>
      <PageHero crumbs={[{ name: "Faculty", href: "/faculty/" }]} title="The people who teach at Tower Hill" intro="Credentials are listed exactly as they appear on the institute's materials." />
      <section className="section-y">
        <div className="container-x">
          <Link href="/about/tutor/" className="group grid items-center gap-8 rounded-[2rem] bg-midnight p-6 text-chalk sm:grid-cols-[auto_1fr_auto] sm:p-10">
            <div className="relative h-32 w-32 overflow-hidden rounded-full bg-tower">
              <Image src="/images/ashfaque-portrait.webp" alt="" fill sizes="128px" className="duo object-cover" />
            </div>
            <div>
              <h2 className="text-title font-semibold">{head.honorific} {head.name}</h2>
              <p className="mt-1 text-ember">{head.role}</p>
              <p className="mt-3 text-mist">{head.credentials.slice(0, 2).join(", ")}. Teaches {head.subjects.slice(0, 5).join(", ")}.</p>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-white/25 transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>

          <h2 className="mt-20 text-title font-semibold text-midnight">Seminar faculty</h2>
          <p className="text-quiet mt-2">Teachers on the 2024 Final Seminar Series.</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {rest.map((t) => (
              <li key={t.slug}>
                <Link href={`/faculty/${t.slug}/`} className="group flex h-full gap-5 rounded-[1.75rem] p-6 ring-1 ring-graphite/15 transition hover:ring-graphite/40 sm:p-8">
                  <Monogram name={t.name} />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-midnight group-hover:text-crescent-ink">{t.honorific} {t.name}</h3>
                    <p className="text-sm text-slate">{t.subjects.join(", ")}</p>
                    <ul className="mt-3 space-y-1 text-graphite">
                      {t.credentials.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-quiet mt-10 max-w-2xl text-sm">Are you a qualified teacher? <Link href="/careers/" className="underline">Apply to teach at Tower Hill.</Link></p>
        </div>
      </section>
    </>
  );
}
