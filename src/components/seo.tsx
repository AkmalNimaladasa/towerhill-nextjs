import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site, fullAddress } from "@/content/site";
import { lead } from "@/content/faculty";

export const abs = (path = "/") => `${site.url.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;

export function pageMeta({ title, description, path, image = "/og.png", type = "website" }: { title: string; description: string; path: string; image?: string; type?: "website" | "article" }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: abs(path) },
    openGraph: { title, description, url: abs(path), siteName: site.name, type, locale: "en_LK", images: [{ url: abs(image), width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title, description, images: [abs(image)] },
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function organizationSchema() {
  const m = site.locations.main;
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": abs("/#organization"),
    name: site.name,
    alternateName: [site.shortName, "Tower Hill Edu", "THE Panadura"],
    url: abs("/"),
    logo: abs("/icon.svg"),
    image: abs("/og.png"),
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phones[0].tel,
    foundingDate: String(site.foundedYear),
    address: { "@type": "PostalAddress", streetAddress: m.street, addressLocality: `${m.area}, ${m.city}`, addressRegion: m.region, addressCountry: m.country },
    ...(m.geo ? { geo: { "@type": "GeoCoordinates", latitude: m.geo.lat, longitude: m.geo.lng } } : {}),
    areaServed: ["Panadura", "Kalutara District", "Sri Lanka"],
    founder: { "@id": abs("/about/tutor/#person") },
    sameAs: [site.social.instagram, site.social.facebook, site.social.linkedin].filter(Boolean),
    knowsLanguage: "en",
    hasMap: fullAddress(),
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": abs("/about/tutor/#person"),
    name: lead.name,
    jobTitle: "Director and lead lecturer",
    worksFor: { "@id": abs("/#organization") },
    image: abs(lead.photo ?? "/og.png"),
    url: abs("/about/tutor/"),
    knowsAbout: ["Biology", "Chemistry", "Physics", "Mathematics", "Psychology", "Exam preparation"],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "BSc in Psychology" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "diploma", name: "Diploma in Counselling" },
    ],
  };
}

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-mist">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-chalk/90">{c.name}</span>
              ) : (
                <Link href={c.href} className="hover:text-chalk">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.href) })),
        }}
      />
    </>
  );
}
