import { Suspense } from "react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProgrammeExplorer } from "@/components/ProgrammeExplorer";
import { pageMeta, JsonLd, abs } from "@/components/seo";
import { programmes } from "@/content/programmes";
import { site } from "@/content/site";

export const metadata = pageMeta({
  title: "Classes & Programmes: IGCSE, GCSE, A-Level and O/L",
  description:
    "Search Tower Hill's classes by subject, level and format: Cambridge, Edexcel and AQA biology, chemistry, physics, maths and psychology, plus English-medium O/L science in Panadura.",
  path: "/classes/",
});

export default function ClassesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Classes", href: "/classes/" }]}
        title="Find the right class in a few taps"
        intro={<>Filter by subject, level and format. Every class is taught in English and begins with a free 30-minute trial.</>}
      >
        <Link href="/register/" className="btn btn-primary">Register for a class</Link>
      </PageHero>
      <section className="section-y !pt-14">
        <div className="container-x">
          <Suspense>
            <ProgrammeExplorer />
          </Suspense>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Classes at ${site.name}`,
          itemListElement: programmes.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/classes/${p.slug}/`), name: p.title })),
        }}
      />
    </>
  );
}
