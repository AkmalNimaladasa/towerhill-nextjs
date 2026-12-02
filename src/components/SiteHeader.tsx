"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { Logo } from "./Logo";
import { useSound } from "./providers/SoundProvider";
import { sfx } from "@/lib/sound";
import { site } from "@/content/site";
import { Magnetic } from "./Magnetic";

const primary = [
  { href: "/classes/", label: "Classes" },
  { href: "/about/tutor/", label: "The tutor" },
  { href: "/about/institute/", label: "Institute" },
  { href: "/results/", label: "Record" },
  { href: "/resources/", label: "Resources" },
  { href: "/contact/", label: "Contact" },
];

const menu = [
  { href: "/", label: "Home" },
  { href: "/classes/", label: "Classes & programmes" },
  { href: "/about/tutor/", label: "About the tutor" },
  { href: "/about/institute/", label: "About the institute" },
  { href: "/faculty/", label: "Faculty" },
  { href: "/results/", label: "Results & record" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/resources/", label: "Resources" },
  { href: "/careers/", label: "Teach with us" },
  { href: "/faq/", label: "Questions" },
  { href: "/contact/", label: "Contact & location" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { on, toggle } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from browser-only state (URL, storage, device) after hydration
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-crescent focus:px-4 focus:py-2 focus:text-midnight">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
          scrolled || open ? "bg-midnight/95 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.5)]" : "bg-transparent"
        }`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" onMouseEnter={sfx.tick} className="rounded-full">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {primary.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onMouseEnter={sfx.tick}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[0.95rem] transition-colors duration-300 ${
                      isActive(l.href) ? "text-chalk" : "text-mist hover:text-chalk"
                    }`}
                  >
                    {l.label}
                    {isActive(l.href) && (
                      <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-crescent" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-pressed={on}
              aria-label={on ? "Turn interface sound off" : "Turn interface sound on"}
              title={on ? "Sound on" : "Sound off"}
              className="grid h-11 w-11 place-items-center rounded-full text-mist transition-colors hover:bg-white/5 hover:text-chalk"
            >
              {on ? <Volume2 className="h-[1.15rem] w-[1.15rem]" /> : <VolumeX className="h-[1.15rem] w-[1.15rem]" />}
            </button>
            <span className="hidden sm:block">
              <Magnetic>
                <Link href="/register/" className="btn btn-primary !min-h-11 !py-2.5" onClick={sfx.press}>
                  Register
                </Link>
              </Magnetic>
            </span>
            <button
              type="button"
              onClick={() => {
                setOpen((o) => !o);
                sfx.whoosh();
              }}
              aria-expanded={open}
              aria-controls="site-menu"
              className="grid h-11 w-11 place-items-center rounded-full text-chalk hover:bg-white/5"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-midnight pt-[4.5rem] text-chalk"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.25rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.25rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.25rem)" }}
            transition={{ duration: 0.7, ease: [0.83, 0, 0.17, 1] }}
            data-lenis-prevent
          >
            <div className="container-x grid gap-12 py-10 lg:grid-cols-[1.6fr_1fr] lg:py-16">
              <nav aria-label="Site">
                <ul>
                  {menu.map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.18 + i * 0.035, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={l.href}
                        onMouseEnter={sfx.tick}
                        aria-current={pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href)) ? "page" : undefined}
                        className="group flex items-baseline gap-4 border-b border-white/10 py-3 font-display text-[clamp(1.6rem,1rem+2.4vw,2.6rem)] font-semibold tracking-[-0.03em] transition-colors hover:text-ember aria-[current=page]:text-crescent"
                      >
                        {l.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <motion.aside
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="space-y-8 text-mist lg:pt-4"
              >
                <div>
                  <p className="text-sm">Visit</p>
                  <p className="mt-1 text-lg text-chalk">
                    {site.locations.main.street}
                    <br />
                    {site.locations.main.area}, {site.locations.main.city}
                  </p>
                </div>
                <div>
                  <p className="text-sm">Call</p>
                  {site.contact.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="num mt-1 block text-lg text-chalk hover:text-ember">
                      {p.display}
                    </a>
                  ))}
                </div>
                <div>
                  <p className="text-sm">Email</p>
                  <a href={`mailto:${site.contact.email}`} className="mt-1 block text-lg text-chalk hover:text-ember">
                    {site.contact.email}
                  </a>
                </div>
                <Link href="/register/" className="btn btn-primary">
                  Start registration
                </Link>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
