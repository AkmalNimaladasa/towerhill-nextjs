"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SubjectId, Tier } from "./HeroScene";
import { OrbitFallback } from "./OrbitFallback";
import { sfx } from "@/lib/sound";
import { track } from "@/lib/analytics";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function detectTier(): Tier | "static" {
  // Manual override for demos and testing: ?hero=full | lite | static
  const forced = new URLSearchParams(window.location.search).get("hero");
  if (forced === "full" || forced === "lite" || forced === "static") return forced;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  if (nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? "")) return "static";
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return "static";
  } catch {
    return "static";
  }
  if ((nav.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2) return "static";
  const small = window.matchMedia("(max-width: 767px)").matches;
  if (small || (nav.deviceMemory ?? 8) <= 4) return "lite";
  return "full";
}

/**
 * Chooses the hero experience for the device: full WebGL, a lighter WebGL scene on phones,
 * or the static SVG orbit (no WebGL, reduced motion, data saver, low-memory devices).
 * The SVG renders first so the hero never shows an empty frame.
 */
export function HeroStage() {
  const router = useRouter();
  const host = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<Tier | "static" | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const t = detectTier();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from browser-only state (URL, storage, device) after hydration
    if (t === "static") return setTier("static");
    const start = () => setTier(t);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1200 });
    else setTimeout(start, 300);
  }, []);

  // Pause rendering when the hero is off-screen or the tab is hidden.
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let visible = true;
    const update = () => setActive(visible && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const select = (id: SubjectId) => {
    sfx.select();
    track("programme_filter", { subject: id, location: "hero_3d" });
    router.push(`/classes/?subject=${id}`);
  };

  const webgl = tier === "lite" || tier === "full";
  return (
    <div ref={host} className="absolute inset-0" aria-hidden="true">
      <div className={`absolute inset-0 transition-opacity duration-[1400ms] ${ready && webgl ? "opacity-0" : "opacity-100"}`}>
        <OrbitFallback />
      </div>
      {webgl && (
        <div className={`absolute inset-0 transition-opacity duration-[1400ms] ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene tier={tier} active={active} onSelect={select} onReady={() => setReady(true)} />
        </div>
      )}
      {/* Only promise clickable objects when the interactive 3D scene is actually running */}
      {webgl && ready && (
        <p className="pointer-events-none absolute bottom-8 right-28 z-10 hidden text-sm text-mist/80 [animation:rise_.8s_var(--ease-out-expo)_both] xl:block">
          Click an object in the orbit to open its classes
        </p>
      )}
    </div>
  );
}
