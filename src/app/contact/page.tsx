import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/components/seo";
import { MapEmbed } from "@/components/MapEmbed";
import { ContactForm } from "@/components/forms/ContactForm";
import { FaqList } from "@/components/FaqList";
import { WhatsAppIcon, WhatsAppLink } from "@/components/WhatsAppLink";
import { site, fullAddress } from "@/content/site";
import { faqs } from "@/content/faqs";

export const metadata = pageMeta({
  title: "Contact & Location: Keselwatta, Panadura",
  description: `Visit ${site.name} at ${fullAddress()}. Call 075 714 7018, message on WhatsApp or email ${site.contact.email}.`,
  path: "/contact/",
});

export default function ContactPage() {
  const sv = site.locations.seminarVenue;
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", href: "/contact/" }]} title="Talk to Tower Hill" intro="WhatsApp is the quickest way to reach the institute. You can also call, email or visit.">
        <WhatsAppLink location="contact_hero" message={`Hello! I have a question for ${site.name}.`}>
          <WhatsAppIcon /> Chat on WhatsApp
        </WhatsAppLink>
        <a href={`tel:${site.contact.phones[0].tel}`} className="btn btn-ghost-dark">
          <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.contact.phones[0].display}
        </a>
      </PageHero>

      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-10">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-crescent-ink" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-base font-semibold tracking-normal text-slate">Institute</h2>
                <address className="mt-1 text-lg not-italic text-graphite">{site.locations.main.street}<br />{site.locations.main.area}<br />{site.locations.main.city}</address>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-slate" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-base font-semibold tracking-normal text-slate">Seminar hall</h2>
                <address className="mt-1 text-lg not-italic text-graphite">{sv.name}<br />{sv.street}, {sv.area}<br />{sv.city}</address>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-crescent-ink" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-base font-semibold tracking-normal text-slate">Phone</h2>
                {site.contact.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="num mt-1 block text-lg text-graphite link-underline w-fit">{p.display}</a>)}
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-crescent-ink" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-base font-semibold tracking-normal text-slate">Email</h2>
                <a href={`mailto:${site.contact.email}`} className="mt-1 block text-lg text-graphite link-underline w-fit">{site.contact.email}</a>
              </div>
            </div>
            {site.contact.hours.length > 0 && (
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-crescent-ink" aria-hidden="true" />
                <div>
                  <h2 className="font-sans text-base font-semibold tracking-normal text-slate">Opening hours</h2>
                  {site.contact.hours.map((h) => <p key={h.days} className="mt-1 text-lg">{h.days}: {h.time}</p>)}
                </div>
              </div>
            )}
          </div>
          <MapEmbed className="min-h-[24rem]" />
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-[length:var(--text-headline)] font-semibold text-midnight">Send a message</h2>
            <p className="text-quiet mt-4 max-w-md leading-relaxed">Your message opens in WhatsApp or your email app, ready to send. Nothing is stored here.</p>
            <div className="mt-10"><ContactForm /></div>
          </div>
          <div>
            <h2 className="text-title font-semibold text-midnight">Quick answers</h2>
            <div className="mt-6"><FaqList items={faqs.filter((f) => f.group !== "Teachers").slice(2, 8)} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
