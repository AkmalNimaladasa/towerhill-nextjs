import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta, JsonLd } from "@/components/seo";
import { FaqList } from "@/components/FaqList";
import { faqs, type Faq } from "@/content/faqs";

export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: "Answers about Tower Hill's classes, syllabuses, free trial, fees, registration and teaching vacancies.",
  path: "/faq/",
});

const groups: Faq["group"][] = ["Students & parents", "Registration", "Teachers"];

export default function FaqPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Questions", href: "/faq/" }]} title="Questions and answers" intro={<>Can&rsquo;t find what you need? <Link href="/contact/" className="text-chalk underline">Ask the institute directly.</Link></>} />
      <section className="section-y !pt-14">
        <div className="container-x space-y-20">
          {groups.map((g) => (
            <div key={g} className="grid gap-8 lg:grid-cols-[1fr_2fr]">
              <h2 className="text-title font-semibold text-midnight">{g}</h2>
              <FaqList items={faqs.filter((f) => f.group === g)} />
            </div>
          ))}
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
