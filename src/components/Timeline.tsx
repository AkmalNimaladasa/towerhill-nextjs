"use client";

import Image from "@/components/Img";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface TimelineItem {
  date: string;
  title: string;
  detail: string;
  image?: string;
  iso?: string;
}

/**
 * Scroll-drawn timeline: the orange line fills as you read, and each entry lights up
 * when it reaches the middle of the screen. Static for reduced-motion users.
 */
export function Timeline({ items, tone = "light" }: { items: TimelineItem[]; tone?: "light" | "dark" }) {
  const root = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(fill.current, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", scrub: 0.6 } });
      el.querySelectorAll<HTMLElement>("[data-entry]").forEach((entry) => {
        ScrollTrigger.create({
          trigger: entry,
          start: "top 62%",
          end: "bottom 38%",
          onToggle: (self) => entry.setAttribute("data-active", self.isActive || self.progress === 1 ? "true" : "false"),
          onLeave: () => entry.setAttribute("data-active", "true"),
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const dark = tone === "dark";
  return (
    <ol ref={root} className="relative">
      <span aria-hidden="true" className={`absolute bottom-2 left-[0.6875rem] top-2 w-px ${dark ? "bg-white/15" : "bg-graphite/15"}`} />
      <span ref={fill} aria-hidden="true" className="absolute bottom-2 left-[0.6875rem] top-2 w-px origin-top bg-crescent" />
      {items.map((it) => (
        <li
          key={it.title + it.date}
          data-entry
          data-active="true"
          className="group relative grid gap-x-10 gap-y-4 pb-14 pl-12 last:pb-0 md:grid-cols-[9rem_1fr]"
        >
          <span
            aria-hidden="true"
            className={`absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-full transition-colors duration-500 ${dark ? "bg-midnight" : "bg-chalk"}`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-crescent transition-transform duration-500 group-data-[active=false]:scale-50 group-data-[active=false]:bg-mist" />
          </span>
          <time dateTime={it.iso} className={`num pt-0.5 text-sm font-semibold ${dark ? "text-ember" : "text-crescent-ink"}`}>
            {it.date}
          </time>
          <div className="transition-opacity duration-500 group-data-[active=false]:opacity-45">
            <h3 className={`font-display text-xl font-semibold sm:text-2xl ${dark ? "text-chalk" : "text-midnight"}`}>{it.title}</h3>
            <p className={`mt-2 max-w-[58ch] leading-relaxed ${dark ? "text-mist" : "text-slate"}`}>{it.detail}</p>
            {it.image && (
              <div className="relative mt-5 aspect-[16/10] max-w-md overflow-hidden rounded-2xl">
                <Image src={it.image} alt="" fill sizes="28rem" className="object-cover" />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
