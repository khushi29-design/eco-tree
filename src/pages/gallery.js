/** Gallery — drone videos and all field photos (filterable, full-screen viewer). Add media in src/data/media.js */
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import VideoPlayer from "@/components/VideoPlayer";
import { Reveal } from "@/components/Reveal";
import GalleryGrid from "@/sections/GalleryGrid";
import CtaBand from "@/sections/CtaBand";
import { photos, videos, galleryCategories } from "@/data/media";
import { pageSeo, SITE_URL } from "@/data/seo";
import { breadcrumbSchema } from "@/utils/schema";

const crumbs = [{ label: "Home", href: "/" }, { label: "Gallery", href: "/gallery/" }];
const videoSchema = videos.map((v) => ({
  "@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.caption,
  thumbnailUrl: `${SITE_URL}/videos/${v.file}-poster.jpg`, contentUrl: `${SITE_URL}/videos/${v.file}.mp4`, uploadDate: v.added,
}));

export default function Gallery() {
  return (
    <>
      <Seo title={pageSeo.gallery.title} description={pageSeo.gallery.description} path="/gallery/" schema={[breadcrumbSchema(crumbs), ...videoSchema]} />
      <PageHero crumbs={crumbs} short eyebrow="Gallery" title="From the field."
        intro="Restoration, water and soil work, nurseries and learning on site, photographed and filmed on our projects."
        image="/images/projects/gabion-structure-forest-drainage-line" imageAlt="Stone gabion structure in a forest drainage line" />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Photographs" title="On the ground." />
          <GalleryGrid items={photos} categories={galleryCategories} />
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHead eyebrow="Videos" title="Drone footage." />
          <div className="grid grid-2">{videos.map((v, i) => <Reveal key={v.file} delay={i * 0.1}><VideoPlayer {...v} /></Reveal>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
