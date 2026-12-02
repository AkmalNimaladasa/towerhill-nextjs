import type { MetadataRoute } from "next";
import { programmes } from "@/content/programmes";
import { faculty } from "@/content/faculty";
import { posts } from "@/content/posts";
import { abs } from "@/components/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages: [string, number][] = [
    ["/", 1], ["/classes/", 0.9], ["/register/", 0.9], ["/about/tutor/", 0.8], ["/about/institute/", 0.7], ["/results/", 0.7],
    ["/faculty/", 0.6], ["/careers/", 0.6], ["/gallery/", 0.5], ["/resources/", 0.6], ["/contact/", 0.8], ["/faq/", 0.6],
    ["/privacy/", 0.2], ["/terms/", 0.2],
  ];
  return [
    ...staticPages.map(([p, priority]) => ({ url: abs(p), lastModified: now, priority })),
    ...programmes.map((p) => ({ url: abs(`/classes/${p.slug}/`), lastModified: now, priority: 0.8 })),
    ...faculty.filter((t) => !t.lead).map((t) => ({ url: abs(`/faculty/${t.slug}/`), lastModified: now, priority: 0.4 })),
    ...posts.map((p) => ({ url: abs(`/resources/${p.slug}/`), lastModified: new Date(p.date), priority: 0.5 })),
  ];
}
