"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { sfx } from "@/lib/sound";

// The first page a visitor lands on renders immediately (no fade), so content paints
// without waiting for JavaScript. Later in-app navigations get the transition.
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const animate = !firstLoad && !reduce;
  useEffect(() => {
    if (!firstLoad) sfx.whoosh();
    firstLoad = false;
  }, []);
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
