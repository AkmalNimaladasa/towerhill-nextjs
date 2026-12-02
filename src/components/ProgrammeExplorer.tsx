"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Search, Monitor, MapPin, RotateCcw } from "lucide-react";
import { programmes, subjects, levels } from "@/content/programmes";
import { track } from "@/lib/analytics";
import { sfx } from "@/lib/sound";

type Fmt = "all" | "online" | "in-person";

export function ProgrammeExplorer() {
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState<string>("all");
  const [level, setLevel] = useState<string>("all");
  const [fmt, setFmt] = useState<Fmt>("all");

  // Read ?subject= from the URL (links from the hero orbit and elsewhere).
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("subject");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from browser-only state (URL, storage, device) after hydration
    if (s && subjects.some((x) => x.key === s)) setSubject(s);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (subject === "all") url.searchParams.delete("subject");
    else url.searchParams.set("subject", subject);
    window.history.replaceState(null, "", url);
  }, [subject]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return programmes.filter((p) => {
      if (subject !== "all" && p.subject !== subject) return false;
      if (level !== "all" && p.level !== level) return false;
      if (fmt === "online" && !p.format.includes("Online")) return false;
      if (fmt === "in-person" && !/in person/i.test(p.format)) return false;
      if (!term) return true;
      const hay = [p.title, p.summary, p.subjectLabel, p.level, p.format, ...p.boards, ...p.keywords].join(" ").toLowerCase();
      return term.split(/\s+/).every((w) => hay.includes(w.replace(/s$/, "")));
    });
  }, [q, subject, level, fmt]);

  const pick = (setter: (v: string) => void, v: string, kind: "subject" | "level" | "method") => {
    setter(v);
    sfx.select();
    track("programme_filter", { [kind]: v });
  };
  const reset = () => {
    setQ("");
    setSubject("all");
    setLevel("all");
    setFmt("all");
  };
  const active = q || subject !== "all" || level !== "all" || fmt !== "all";

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14">
        <div className="space-y-7 lg:sticky lg:top-28 lg:self-start">
          <div>
            <label htmlFor="class-search" className="field-label">Search classes</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" aria-hidden="true" />
              <input id="class-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Edexcel biology" className="input !pl-11" />
            </div>
          </div>
          <fieldset>
            <legend className="field-label">Subject</legend>
            <div className="flex flex-wrap gap-2">
              {[{ key: "all", label: "All" }, ...subjects].map((s) => (
                <button key={s.key} type="button" className="chip" aria-pressed={subject === s.key} onClick={() => pick(setSubject, s.key, "subject")}>
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="field-label">Level</legend>
            <div className="flex flex-wrap gap-2">
              {["all", ...levels].map((l) => (
                <button key={l} type="button" className="chip" aria-pressed={level === l} onClick={() => pick(setLevel, l, "level")}>
                  {l === "all" ? "All levels" : l}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="field-label">Format</legend>
            <div className="flex flex-wrap gap-2">
              {([
                ["all", "Any"],
                ["online", "Online"],
                ["in-person", "In person"],
              ] as const).map(([v, l]) => (
                <button key={v} type="button" className="chip" aria-pressed={fmt === v} onClick={() => pick((x) => setFmt(x as Fmt), v, "method")}>
                  {l}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4 pb-4" aria-live="polite">
            <p className="text-quiet num">
              {results.length} {results.length === 1 ? "class" : "classes"}
            </p>
            {active && (
              <button type="button" onClick={reset} className="inline-flex items-center gap-2 text-sm font-semibold text-tower hover:underline">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Clear filters
              </button>
            )}
          </div>
          <ul className="border-t border-graphite/15">
            <AnimatePresence initial={false} mode="popLayout">
              {results.map((p) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-graphite/15"
                >
                  <Link href={`/classes/${p.slug}/`} onMouseEnter={sfx.tick} className="group grid gap-4 py-7 sm:grid-cols-[1fr_auto] sm:items-center">
                    <div>
                      <h2 className="font-display text-[clamp(1.45rem,1.1rem+1.2vw,2.1rem)] font-semibold leading-tight text-midnight transition-colors group-hover:text-crescent-ink">
                        {p.title}
                      </h2>
                      <p className="text-quiet mt-2 max-w-[60ch] leading-relaxed">{p.summary}</p>
                      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-graphite">
                        <span>{p.level}</span>
                        <span>{p.boards.join(", ")}</span>
                        <span className="inline-flex items-center gap-1.5">
                          {p.format === "Online" ? <Monitor className="h-3.5 w-3.5" aria-hidden="true" /> : <MapPin className="h-3.5 w-3.5" aria-hidden="true" />}
                          {p.format}
                        </span>
                        <span>{p.medium} medium</span>
                        <span className={p.status === "Enrolling" ? "font-semibold text-success" : "text-slate"}>{p.status === "Enrolling" ? "Enrolling now" : "Seasonal, ask for dates"}</span>
                      </p>
                    </div>
                    <span className="hidden h-12 w-12 place-items-center rounded-full ring-1 ring-graphite/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:bg-midnight group-hover:text-chalk sm:grid">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {results.length === 0 && (
            <div className="py-16">
              <p className="font-display text-title font-semibold text-midnight">No class matches those filters.</p>
              <p className="text-quiet mt-2">Clear a filter, or ask on WhatsApp: new groups open when there is demand.</p>
              <button type="button" onClick={reset} className="btn btn-ghost-light mt-6">Clear filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
