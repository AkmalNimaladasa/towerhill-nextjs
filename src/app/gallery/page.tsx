import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { pageMeta } from "@/components/seo";

export const metadata = pageMeta({
  title: "Gallery: Classrooms, Seminars and Events",
  description: "Photos from Tower Hill Educational Institute: classrooms, final science seminars, batch farewells and the annual Ifthar.",
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Gallery", href: "/gallery/" }]} title="Inside Tower Hill" intro="Classrooms, seminars and the moments students remember." />
      <section className="section-y !pt-14">
        <div className="container-x">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
