import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { pageMeta, JsonLd, abs } from "@/components/seo";
import { posts, getPost } from "@/content/posts";
import { site } from "@/content/site";
import { TrackView } from "@/components/TrackView";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/resources/${p.slug}/`, type: "article" });
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const related = posts.filter((x) => x.slug !== p.slug).slice(0, 2);
  return (
    <>
      <TrackView event="resource_view" params={{ article: p.slug }} />
      <PageHero
        crumbs={[{ name: "Resources", href: "/resources/" }, { name: p.title, href: `/resources/${p.slug}/` }]}
        title={p.title}
        intro={<span className="num text-base">{p.category}. By {p.author}. {fmt(p.date)}, {p.readMinutes} min read.</span>}
      />
      <article className="section-y !pt-14">
        <div className="container-x">
          <div className="prose-th mx-auto max-w-[68ch] text-graphite">
            {!p.reviewed && (
              <p className="rounded-xl bg-ember/25 px-4 py-3 !text-sm !leading-relaxed text-midnight">Draft article: awaiting review by the institute before publication.</p>
            )}
            {p.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i} className="text-midnight">{b.text}</h2>;
              if (b.type === "ul") return <ul key={i}>{b.items!.map((it) => <li key={it}>{it}</li>)}</ul>;
              if (b.type === "note") return <p key={i} className="rounded-2xl bg-paper p-6 !text-base ring-1 ring-graphite/10">{b.text}</p>;
              return <p key={i}>{b.text}</p>;
            })}
          </div>
          <div className="mx-auto mt-16 max-w-[68ch] rounded-[1.75rem] bg-midnight p-8 text-chalk">
            <p className="font-display text-title font-semibold">Want help putting this into practice?</p>
            <p className="mt-2 text-mist">Book a free 30-minute trial session with Tower Hill.</p>
            <Link href="/register/" className="btn btn-primary mt-6">Register for a trial</Link>
          </div>
          {related.length > 0 && (
            <aside className="mx-auto mt-16 max-w-[68ch]">
              <h2 className="text-title font-semibold text-midnight">Keep reading</h2>
              <ul className="mt-6 divide-y divide-graphite/15 border-y border-graphite/15">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/resources/${r.slug}/`} className="block py-5 font-display text-xl font-semibold text-midnight hover:text-crescent-ink">{r.title}</Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.date,
          author: { "@type": "Organization", name: p.author, url: abs("/") },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: abs("/icon.svg") } },
          mainEntityOfPage: abs(`/resources/${p.slug}/`),
          image: abs("/og.png"),
          inLanguage: "en",
        }}
      />
    </>
  );
}
