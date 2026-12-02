/** Services — the eight capabilities, what changes when we are on site, and how to engage us. */
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import ServicesGrid from "@/sections/ServicesGrid";
import CtaBand from "@/sections/CtaBand";
import { capabilities } from "@/data/capabilities";
import { pageSeo } from "@/data/seo";
import { withWithout, whyUs, engagementModels, engagementNote } from "@/data/company";
import { breadcrumbSchema, serviceSchema } from "@/utils/schema";

const crumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/capabilities/" }];

export default function Capabilities() {
  return (
    <>
      <Seo title={pageSeo.capabilities.title} description={pageSeo.capabilities.description} path="/capabilities/"
        schema={[breadcrumbSchema(crumbs), ...capabilities.map(serviceSchema)]} />
      <PageHero crumbs={crumbs} eyebrow="Services" title="Eight capabilities. One accountable team."
        intro="Ecology, engineering, education and evidence, brought together with the tools and products to go with them."
        image="/images/projects/gabion-structure-forest-drainage-line" imageAlt="Gabion structure built across a forest drainage line" />

      <section className="section">
        <div className="container">
          <ServicesGrid featured={8} />
        </div>
      </section>

      <section className="section section--stone">
        <div className="container">
          <SectionHead eyebrow="What changes when we are on site" title="From activity to outcome." />
          <div className="compare" role="table" aria-label="Without and with an integrated partner">
            <div className="compare__row compare__row--head" role="row">
              <span role="columnheader">Usually</span><span role="columnheader">With EcoTree Logics</span>
            </div>
            {withWithout.map(([a, b], i) => (
              <Reveal className="compare__row" role="row" key={i} delay={i * 0.04}>
                <span role="cell" className="compare__without">{a}</span>
                <span role="cell" className="compare__with">{b}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why us" title="Lower risk. Clearer evidence." />
          <div className="grid grid-4">
            {whyUs.map((w, i) => (
              <Reveal className="discipline-card" key={w.title} delay={i * 0.07}>
                <span className="discipline-card__num">0{i + 1}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="engage">
            <Reveal as="h3" className="engage__title">Engage us for one stage, or for the whole journey</Reveal>
            <div className="engage__grid">
              {engagementModels.map((m, i) => (
                <Reveal className="engage__col" key={m.name} delay={i * 0.06}>
                  <h4>{m.name}</h4>
                  <ul>{m.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </Reveal>
              ))}
            </div>
            <p className="note">{engagementNote}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
