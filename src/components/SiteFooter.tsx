import Link from "next/link";
import { Instagram, Facebook, Linkedin } from "./BrandIcons";
import { Logo } from "./Logo";
import { site, fullAddress } from "@/content/site";
import { WhatsAppIcon } from "./WhatsAppLink";
import { registrationLink } from "@/lib/whatsapp";

const cols = [
  {
    title: "Study",
    links: [
      { href: "/classes/", label: "All classes" },
      { href: "/classes/igcse-gcse-biology/", label: "IGCSE / GCSE Biology" },
      { href: "/classes/as-a-level-biology/", label: "A-Level Biology" },
      { href: "/classes/ol-science-english-medium/", label: "O/L Science" },
      { href: "/register/", label: "Register" },
    ],
  },
  {
    title: "Institute",
    links: [
      { href: "/about/tutor/", label: "Ashfaque Anasdeen" },
      { href: "/about/institute/", label: "About Tower Hill" },
      { href: "/faculty/", label: "Faculty" },
      { href: "/results/", label: "Results & record" },
      { href: "/gallery/", label: "Gallery" },
    ],
  },
  {
    title: "More",
    links: [
      { href: "/resources/", label: "Resources" },
      { href: "/careers/", label: "Teach with us" },
      { href: "/faq/", label: "Questions" },
      { href: "/privacy/", label: "Privacy" },
      { href: "/terms/", label: "Terms" },
    ],
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  const socials = [
    { href: site.social.instagram, label: "Instagram", Icon: Instagram },
    { href: site.social.facebook, label: "Facebook", Icon: Facebook },
    { href: site.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  ].filter((s) => s.href);

  return (
    <footer className="on-dark relative overflow-hidden pb-28 lg:pb-10">
      <div className="container-x pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="text-quiet mt-6 leading-relaxed">
              Science, maths and psychology for Cambridge, Edexcel and AQA students, and English-medium O/L science in Panadura.
            </p>
            <address className="mt-6 not-italic leading-relaxed text-chalk">
              {fullAddress()}
              <br />
              <a className="num hover:text-ember" href={`tel:${site.contact.phones[0].tel}`}>{site.contact.phones[0].display}</a>
              {" / "}
              <a className="num hover:text-ember" href={`tel:${site.contact.phones[1].tel}`}>{site.contact.phones[1].display}</a>
              <br />
              <a className="hover:text-ember" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </address>
            <div className="mt-6 flex gap-2">
              <a href={registrationLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full text-mist ring-1 ring-white/15 hover:text-chalk hover:ring-white/40">
                <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
              </a>
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full text-mist ring-1 ring-white/15 hover:text-chalk hover:ring-white/40">
                  <Icon className="h-[1.1rem] w-[1.1rem]" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2 className="font-sans text-sm font-semibold tracking-normal text-mist">{c.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-underline text-chalk/90 hover:text-chalk">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          data-word="Tower Hill"
          className="pointer-events-none mt-20 select-none font-display text-[clamp(4rem,15vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.04em] text-white/[0.045] before:content-[attr(data-word)]"
        />
        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-mist sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. {site.tagline}.</p>
          <p>{site.motto}.</p>
        </div>
      </div>
    </footer>
  );
}
