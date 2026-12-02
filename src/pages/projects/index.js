/** Initiatives — flagship projects, field infrastructure and drone footage (slides 18–20). */
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import VideoPlayer from "@/components/VideoPlayer";
import Img from "@/components/Img";
import { Reveal } from "@/components/Reveal";
import FeaturedInitiatives from "@/sections/FeaturedInitiatives";
import CtaBand from "@/sections/CtaBand";
import { infrastructure } from "@/data/projects";
import { videos } from "@/data/media";
import { pageSeo } from "@/data/seo";
import { breadcrumbSchema } from "@/utils/schema";

const crumbs = [{ label: "Home", href: "/" }, { label: "Initiatives", href: "/projects/" }];

export default function Projects() {
  return (
    <>
      <Seo title={pageSeo.projects.title} description={pageSeo.projects.description} path="/projects/" schema={breadcrumbSchema(crumbs)} />
      <PageHero crumbs={crumbs} eyebrow="Initiatives" title="Work you can walk through."
        intro="Long-term restoration, rare-plant conservation and the field infrastructure that holds them together, around Nagpur."
        image="/images/forest/aerial-view-native-plantation-trenches" imageAlt="Aerial view of a restored native plantation with soil-moisture trenches" />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Featured projects" title="Degraded land brought back. Rare plants conserved." />
          <FeaturedInitiatives />
        </div>
      </section>

      <section className="section section--stone" id="infrastructure">
        <div className="container">
          <SectionHead eyebrow="Field implementation" title="What has been built on the ground." intro="Six kinds of conservation work, each completed in the field." />
          <div className="infra">
            {infrastructure.map((it, i) => (
              <Reveal className="infra__card" key={it.title} delay={(i % 3) * 0.08}>
                <div className="infra__media"><Img src={it.image} alt={it.alt} sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" /></div>
                <div className="infra__body">
                  <span className="chip">{it.status}</span>
                  <h3>{it.title}</h3>
                  <p>{it.purpose}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHead eyebrow="From the air" title="Drone footage from the field." action={{ href: "/gallery/", label: "Open the gallery" }} />
          <div className="grid grid-2">
            {videos.map((v, i) => <Reveal key={v.file} delay={i * 0.1}><VideoPlayer {...v} /></Reveal>)}
          </div>
        </div>
      </section>
      <CtaBand title="Have a site like these?" href="/contact/?type=project" label="Start a project enquiry" />
    </>
  );
}
