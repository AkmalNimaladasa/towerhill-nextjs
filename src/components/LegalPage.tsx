import { PageHero } from "./PageHero";

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ name: title, href: path }]} title={title} intro={`Last updated ${updated}.`} />
      <section className="section-y !pt-14">
        <div className="container-x">
          <div className="prose-th mx-auto max-w-[68ch] text-graphite">
            <p className="rounded-xl bg-ember/25 px-4 py-3 !text-sm text-midnight">
              Template wording prepared for the institute. Have it reviewed before launch; it is not legal advice.
            </p>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
