"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { SOUND_KEY, setSoundEnabled, sfx } from "@/lib/sound";

const Ctx = createContext<{ on: boolean; toggle: () => void }>({ on: false, toggle: () => {} });

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);

  // Remember the visitor's last explicit choice, but the AudioContext itself is only
  // created on their next interaction (browsers block audio before a gesture).
  useEffect(() => {
    let stored = false;
    try {
      stored = localStorage.getItem(SOUND_KEY) === "on";
    } catch {}
    if (!stored) return;
    const arm = () => {
      setSoundEnabled(true);
      setOn(true);
    };
    window.addEventListener("pointerdown", arm, { once: true });
    window.addEventListener("keydown", arm, { once: true });
    return () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
    };
  }, []);

  const toggle = useCallback(() => {
    setOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      if (next) setTimeout(() => sfx.select(), 30);
      return next;
    });
  }, []);

  return <Ctx.Provider value={{ on, toggle }}>{children}</Ctx.Provider>;
}

export const useSound = () => useContext(Ctx);
