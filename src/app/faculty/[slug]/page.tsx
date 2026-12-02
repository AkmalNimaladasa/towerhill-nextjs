import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { pageMeta, JsonLd, abs } from "@/components/seo";
import { faculty, getTeacher } from "@/content/faculty";
import { site } from "@/content/site";
import { Monogram } from "@/components/Monogram";

export const dynamicParams = false;
export function generateStaticParams() {
  return faculty.filter((t) => !t.lead).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTeacher((await params).slug);
  if (!t) return {};
  return pageMeta({
    title: `${t.honorific} ${t.name}, ${t.subjects.join(" & ")} Teacher`,
    description: `${t.honorific} ${t.name}: ${t.role} at ${site.name}. ${t.credentials.join(". ")}.`,
    path: `/faculty/${t.slug}/`,
  });
}

export default async function TeacherPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTeacher((await params).slug);
  if (!t || t.lead) notFound();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Faculty", href: "/faculty/" }, { name: `${t.honorific} ${t.name}`, href: `/faculty/${t.slug}/` }]}
        title={`${t.honorific} ${t.name}`}
        intro={t.role}
        aside={<div className="hidden justify-end lg:flex"><Monogram name={t.name} size="h-40 w-40 text-5xl" /></div>}
      />
      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-title font-semibold text-midnight">Qualifications and experience</h2>
            <ul className="mt-6 space-y-4">
              {t.credentials.map((c) => <li key={c} className="border-b border-graphite/15 pb-4 text-lg">{c}</li>)}
            </ul>
            <p className="text-quiet mt-4 text-sm">Source: {t.source}.</p>
          </div>
          <div>
            <h2 className="text-title font-semibold text-midnight">Subjects</h2>
            <p className="mt-6 text-lg">{t.subjects.join(", ")}</p>
            <div className="measure mt-8 space-y-4 text-lg leading-relaxed text-graphite">
              {t.bio.map((b) => <p key={b}>{b}</p>)}
            </div>
            <Link href="/register/" className="btn btn-primary mt-10">Ask about upcoming seminars</Link>
          </div>
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: `${t.honorific} ${t.name}`, jobTitle: t.role, worksFor: { "@type": "EducationalOrganization", name: site.name, url: abs("/") }, url: abs(`/faculty/${t.slug}/`) }} />
    </>
  );
}
