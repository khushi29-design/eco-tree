/**
 * Capability detail page — ONE template for all eight capabilities.
 * Content comes from src/data/capabilities.js; each page gets its own URL, title, description and Service schema.
 * Order: what it is & why it matters · what we provide · benefits · special feature · enquiry.
 */
import Link from "next/link";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import EnquiryForm from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { capabilityIcons, IconArrow, IconWhatsApp } from "@/components/Icons";
import CapabilityFeature from "@/sections/CapabilityFeature";
import { capabilities, getCapability } from "@/data/capabilities";
import { breadcrumbSchema, serviceSchema } from "@/utils/schema";
import { whatsappLink } from "@/utils/links";

export default function CapabilityPage({ slug }) {
  const c = getCapability(slug);
  const idx = capabilities.findIndex((x) => x.slug === slug);
  const prev = capabilities[(idx - 1 + capabilities.length) % capabilities.length];
  const next = capabilities[(idx + 1) % capabilities.length];
  const path = `/capabilities/${c.slug}/`;
  const crumbs = [{ label: "Home", href: "/" }, { label: "Services", href: "/capabilities/" }, { label: c.title, href: path }];
  const Icon = capabilityIcons[c.letter];

  return (
    <>
      <Seo title={`${c.seoTitle} | EcoTree Logics`} description={c.seoDescription} path={path} image={`${c.image}.webp`} imageAlt={c.imageAlt}
        schema={[breadcrumbSchema(crumbs), serviceSchema(c)]} />
      <PageHero crumbs={crumbs} eyebrow={`Service ${c.letter} of ${capabilities.length}`} title={c.title} intro={c.oneLine} image={c.image} imageAlt={c.imageAlt} letter={c.letter}>
        <div className="btn-row">
          <a className="btn btn--primary" href="#enquire">Enquire about this service <span className="arrow"><IconArrow /></span></a>
          <a className="btn btn--ghost-light" href={whatsappLink(`Hello EcoTree Logics, I would like to know more about ${c.title}.`)} target="_blank" rel="noopener noreferrer"><IconWhatsApp width="18" height="18" /> WhatsApp</a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="qa-grid">
            <Reveal className="qa-card">
              <span className="qa-card__icon"><Icon /></span>
              <h2>What it is</h2>
              <p>{c.whatItIs}</p>
            </Reveal>
            <Reveal className="qa-card qa-card--accent" delay={0.1}>
              <span className="chip chip--gold">Why it matters</span>
              <p className="qa-card__big">{c.whyItMatters}</p>
            </Reveal>
          </div>

          <div className="split split--top provides">
            <SectionHead eyebrow="What we provide" title="Everything the site needs, from one team." />
            <Reveal><ul className="check-list check-list--grid">{c.provides.map((p) => <li key={p}>{p}</li>)}</ul></Reveal>
          </div>

          <div className="benefits">
            <Reveal as="h2" className="benefits__title">How it helps you</Reveal>
            <div className="grid grid-3">
              {c.benefits.map((b, i) => (
                <Reveal className="benefit" key={b} delay={i * 0.08}>
                  <span className="benefit__num">0{i + 1}</span>
                  <p>{b}</p>
                </Reveal>
              ))}
            </div>
            {c.disclaimer && <p className="disclaimer">{c.disclaimer}</p>}
          </div>
        </div>
      </section>

      <CapabilityFeature feature={c.feature} />

      <section className="section section--stone" id="enquire">
        <div className="container split split--top">
          <div className="enquire-intro">
            <p className="eyebrow">Service enquiry</p>
            <h2>Talk to us about {c.title.toLowerCase()}.</h2>
            <p className="lead">Start with one site. Scope, deliverables, budget and timeline are defined for each project.</p>
          </div>
          <EnquiryForm type="service" preset={c.title} />
        </div>
      </section>

      <nav className="pager" aria-label="More services">
        <div className="container pager__inner">
          <Link href={`/capabilities/${prev.slug}/`} className="pager__link"><small>Previous</small>{prev.title}</Link>
          <Link href="/capabilities/" className="pager__all">All services</Link>
          <Link href={`/capabilities/${next.slug}/`} className="pager__link pager__link--next"><small>Next</small>{next.title}</Link>
        </div>
      </nav>
    </>
  );
}

export function getStaticPaths() {
  return { paths: capabilities.map((c) => ({ params: { slug: c.slug } })), fallback: false };
}
export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
