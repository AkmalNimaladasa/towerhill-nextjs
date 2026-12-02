"use client";

import Image from "@/components/Img";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, galleryCategories, type GalleryCategory } from "@/content/gallery";
import { sfx } from "@/lib/sound";

export function GalleryGrid() {
  const [cat, setCat] = useState<GalleryCategory | "All">("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = cat === "All" ? gallery : gallery.filter((g) => g.category === cat);

  const open = (i: number) => {
    setIndex(i);
    sfx.whoosh();
    dialog.current?.showModal();
  };
  const close = useCallback(() => {
    dialog.current?.close();
    setIndex(null);
  }, []);
  const step = useCallback(
    (d: number) => {
      setIndex((i) => (i === null ? i : (i + d + items.length) % items.length));
      sfx.tick();
    },
    [items.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index !== null ? items[index] : null;

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {(["All", ...galleryCategories] as const).map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => { setCat(c); sfx.select(); }}>
            {c}
          </button>
        ))}
      </div>
      <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        <AnimatePresence initial={false}>
          {items.map((g, i) => (
            <motion.li
              key={g.src}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 break-inside-avoid"
            >
              <button type="button" onClick={() => open(i)} className="group block w-full overflow-hidden rounded-[1.5rem] text-left" aria-label={`Open photo: ${g.caption}`}>
                <span className="relative block overflow-hidden" style={{ aspectRatio: `${g.width}/${g.height}` }}>
                  <Image src={g.src} alt={g.alt} fill priority={i < 3} fetchPriority={i < 2 ? "high" : "auto"} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
                </span>
                <span className="mt-3 block px-1 text-sm text-slate">{g.caption}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && close()}
        aria-label="Photo viewer"
        className="m-0 h-full max-h-none w-full max-w-none bg-deep/95 p-0 text-chalk backdrop:bg-deep/80"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-4">
              <p className="num text-sm text-mist">{(index ?? 0) + 1} / {items.length}</p>
              <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10" aria-label="Close photo viewer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex-1">
              <AnimatePresence mode="wait">
                <motion.div key={current.src} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-4 sm:inset-16">
                  <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-midnight/80 hover:bg-midnight" aria-label="Previous photo">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => step(1)} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-midnight/80 hover:bg-midnight" aria-label="Next photo">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <p className="p-5 text-center text-mist">{current.caption}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
