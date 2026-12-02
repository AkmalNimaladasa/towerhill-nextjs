import { Breadcrumbs, type Crumb } from "./seo";

/** Shared dark header for inner pages. The crescent arc is the site's single recurring motif. */
export function PageHero({
  title,
  intro,
  crumbs,
  children,
  aside,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: Crumb[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden pt-[4.5rem]">
      <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute -right-40 -top-24 -z-10 h-[34rem] w-[34rem] opacity-70 sm:-right-24 lg:right-[-6rem] lg:h-[46rem] lg:w-[46rem]">
        <circle cx="300" cy="300" r="250" fill="none" stroke="#1e3f86" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="190" fill="none" stroke="#1e3f86" strokeWidth="0.8" strokeDasharray="2 8" />
        <path d="M410 75 A250 250 0 0 1 470 485" fill="none" stroke="#f26a1b" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="container-x pb-16 pt-10 sm:pb-20 lg:pb-24 lg:pt-14">
        <Breadcrumbs items={crumbs} />
        <div className={`mt-10 grid gap-10 ${aside ? "lg:grid-cols-[1.5fr_1fr] lg:items-end" : ""}`}>
          <div className="[animation:rise_.9s_var(--ease-out-expo)_both]">
            <h1 className="max-w-[18ch] text-[length:var(--text-headline)] font-semibold leading-[1] text-chalk sm:text-[clamp(2.6rem,1.6rem+4vw,4.75rem)]">
              {title}
            </h1>
            {intro && <div className="text-quiet measure mt-6 text-lg leading-relaxed sm:text-xl">{intro}</div>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
