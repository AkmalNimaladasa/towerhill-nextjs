import Link from "next/link";
import { OrbitFallback } from "@/components/three/OrbitFallback";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="on-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[radial-gradient(120%_90%_at_75%_40%,#163274_0%,#0c1a3a_45%,#070f24_100%)] pt-[4.5rem]">
      <div className="absolute inset-0 -z-10 opacity-70"><OrbitFallback /></div>
      <div className="container-x pb-24">
        <p className="num font-display text-[clamp(5rem,18vw,12rem)] font-bold leading-none tracking-[-0.03em] text-chalk/90">404</p>
        <h1 className="mt-4 max-w-[18ch] text-[length:var(--text-headline)] font-semibold text-chalk">This page drifted out of orbit</h1>
        <p className="text-quiet mt-5 max-w-md text-lg">The link may be old or mistyped. These will get you back on course.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">Go to the home page</Link>
          <Link href="/classes/" className="btn btn-ghost-dark">Browse classes</Link>
          <Link href="/contact/" className="btn btn-ghost-dark">Contact the institute</Link>
        </div>
      </div>
    </section>
  );
}
