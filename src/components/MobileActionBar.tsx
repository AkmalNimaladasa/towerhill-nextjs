"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon, WhatsAppLink } from "./WhatsAppLink";
import { site } from "@/content/site";

/** Thumb-zone bar on phones; floating WhatsApp button on larger screens. */
export function MobileActionBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/register") || pathname.startsWith("/careers")) return null;
  const msg = `Hello! I'm interested in classes at ${site.name}. Could you share more details?`;
  return (
    <>
      <div className="pb-safe fixed inset-x-0 bottom-0 z-30 bg-midnight/95 px-3 pt-3 shadow-[0_-10px_30px_-12px_rgb(0_0_0/0.5)] lg:hidden">
        <div className="flex gap-2">
          <Link href="/register/" className="btn btn-primary flex-1">
            Register for a class
          </Link>
          <WhatsAppLink message={msg} location="mobile_bar" className="btn btn-whatsapp !px-4" ariaLabel="Chat on WhatsApp">
            <WhatsAppIcon />
          </WhatsAppLink>
        </div>
      </div>
      <WhatsAppLink
        message={msg}
        location="floating"
        ariaLabel="Chat with Tower Hill on WhatsApp"
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 place-items-center rounded-full bg-[#157347] text-white shadow-[0_12px_30px_-10px_rgb(0_0_0/0.55)] transition-transform duration-300 hover:scale-105 lg:grid"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </WhatsAppLink>
    </>
  );
}
