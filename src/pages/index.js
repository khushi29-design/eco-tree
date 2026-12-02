/**
 * Home page — understood in under a minute:
 *   1 Hero (3D)  →  2 About  →  3 What we do  →  4 Impact  →  5 Explore nature
 *   →  6 Approach  →  7 Featured initiatives  →  8 Join the movement  →  9 Footer (Layout)
 */
import Seo from "@/components/Seo";
import SectionHead from "@/components/SectionHead";
import { pageSeo } from "@/data/seo";
import Hero from "@/sections/home/Hero";
import AboutIntro from "@/sections/home/AboutIntro";
import ExploreNature from "@/sections/home/ExploreNature";
import ServicesGrid from "@/sections/ServicesGrid";
import ImpactDashboard from "@/sections/ImpactDashboard";
import Approach from "@/sections/Approach";
import FeaturedInitiatives from "@/sections/FeaturedInitiatives";
import JoinMovement from "@/sections/JoinMovement";

export default function Home() {
  return (
    <>
      <Seo title={pageSeo.home.title} description={pageSeo.home.description} path="/" />

      <Hero />
      <AboutIntro />

      <section className="section section--stone" aria-labelledby="services-title">
        <div className="container">
          <SectionHead id="services-title" eyebrow="What we do" title="Eight capabilities. One accountable team."
            intro="Engage us for one stage, or for the whole journey from first survey to final monitoring report."
            action={{ href: "/capabilities/", label: "All services" }} />
          <ServicesGrid />
        </div>
      </section>

      <ImpactDashboard />
      <ExploreNature />
      <Approach />

      <section className="section section--stone" aria-labelledby="initiatives-title">
        <div className="container">
          <SectionHead id="initiatives-title" eyebrow="Featured initiatives" title="Work you can walk through."
            action={{ href: "/projects/", label: "All initiatives" }} />
          <FeaturedInitiatives />
        </div>
      </section>

      <JoinMovement />
    </>
  );
}
