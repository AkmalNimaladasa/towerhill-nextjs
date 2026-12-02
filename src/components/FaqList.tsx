"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Faq } from "@/content/faqs";
import { JsonLd } from "./seo";
import { sfx } from "@/lib/sound";

export function FaqList({ items, schema = false, tone = "light" }: { items: Faq[]; schema?: boolean; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(0);
  const border = tone === "dark" ? "border-white/12" : "border-graphite/15";
  return (
    <div>
      <ul className={`border-t ${border}`}>
        {items.map((f, i) => {
          const isOpen = open === i;
          const id = `faq-${i}-${f.q.length}`;
          return (
            <li key={f.q} className={`border-b ${border}`}>
              <h3 className="font-sans tracking-normal">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => {
                    setOpen(isOpen ? null : i);
                    sfx.tick();
                  }}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold"
                >
                  {f.q}
                  <Plus className={`h-5 w-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "rotate-45 text-crescent" : ""}`} aria-hidden="true" />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={id}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className={`measure pb-6 text-[1.05rem] leading-relaxed ${tone === "dark" ? "text-mist" : "text-slate"}`}>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
    </div>
  );
}
