"use client";

import { useEffect, useRef, useState } from "react";

/** Counts up once when visible. Renders the final value on the server and for reduced motion. */
export function Counter({ value, suffix = "", from }: { value: number; suffix?: string; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Numbers already on screen at load stay still: animating them would delay the page's largest paint.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const start = from ?? (value > 1000 ? value - 40 : 0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1400;
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(2, -10 * p);
          setN(Math.round(start + (value - start) * (p === 1 ? 1 : eased)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        setN(start);
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, from]);

  return (
    <span ref={ref} className="num">
      {n}
      {suffix}
    </span>
  );
}
