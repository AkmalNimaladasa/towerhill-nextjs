"use client";

import { sfx } from "@/lib/sound";

/** Scrolls to the application form and pre-fills the role's subject. */
export function ApplyLink({ role, className, children }: { role: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#apply"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        sfx.press();
        window.dispatchEvent(new CustomEvent("th-apply-role", { detail: role }));
        document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
