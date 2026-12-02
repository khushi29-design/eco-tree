/**
 * CapabilityFeature.jsx — the special interactive block on each capability page.
 * Which block appears is set by `feature` in src/data/capabilities.js.
 */
import { useState } from "react";
import Link from "next/link";
import { restoreEnrichInterpret, carbonTerms, learningPlay, learningNote, destinations, galmobile } from "@/data/capabilities";
import { products, categories } from "@/data/products";
import RidgeToValley from "@/components/RidgeToValley";
import BeforeAfter from "@/components/BeforeAfter";
import SectionHead from "@/components/SectionHead";
import Img from "@/components/Img";
import { Reveal } from "@/components/Reveal";
import { IconArrow, IconWater } from "@/components/Icons";

function Section({ eyebrow, title, dark = false, children }) {
  return (
    <section className={`section ${dark ? "section--dark" : "section--stone"}`}>
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={title} />
        {children}
      </div>
    </section>
  );
}

function StageCols({ stages }) {
  return (
    <div className="stages">
      {stages.map((s, i) => (
        <Reveal className="stage" key={s.stage} delay={i * 0.1}>
          <span className="stage__num">0{i + 1}</span>
          <h3>{s.stage}</h3>
          <p className="stage__tag">{s.tagline}</p>
          <ul className="check-list">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
        </Reveal>
      ))}
    </div>
  );
}

function LearningTabs() {
  const [a, setA] = useState(0);
  const g = learningPlay[a];
  return (
    <>
      <div className="age-tabs" role="tablist" aria-label="Age groups">
        {learningPlay.map((x, i) => (
          <button key={x.ages} role="tab" id={`age-${i}`} aria-selected={a === i} aria-controls="age-panel" onClick={() => setA(i)}>
            <small>{x.ages}</small><strong>{x.theme}</strong>
          </button>
        ))}
      </div>
      <div className="age-panel" role="tabpanel" id="age-panel" aria-labelledby={`age-${a}`} key={a}>
        <ul className="pill-list">{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
      </div>
      <p className="note" style={{ marginTop: 20 }}>{learningNote}</p>
    </>
  );
}

export default function CapabilityFeature({ feature }) {
  switch (feature) {
    case "restore-enrich-interpret":
      return (
        <>
          <Section eyebrow="From planting to living landscape" title="Restore, enrich, interpret, in that order."><StageCols stages={restoreEnrichInterpret} /></Section>
          <section className="section">
            <div className="container split">
              <BeforeAfter before="/images/projects/nursery-site-before.webp" after="/images/projects/nursery-site-after-shade-net.webp"
                beforeAlt="Nursery site before work: bare ground with trenches and pipes" afterAlt="The same site after: a completed shade-net nursery" />
              <div>
                <SectionHead eyebrow="On the ground" title="A nursery site, before and after." intro="Drag to compare. Nursery development raises the native planting stock that restoration depends on." />
                <Link className="text-link" href="/projects/#infrastructure">See field infrastructure <span className="arrow"><IconArrow /></span></Link>
              </div>
            </div>
          </section>
        </>
      );
    case "ridge-to-valley":
      return (
        <Section eyebrow="Water and soil, the foundation" title="Slow it, sink it, store it: from ridge to valley." dark>
          <RidgeToValley />
        </Section>
      );
    case "habitats":
      return <Section eyebrow="Habitats, not just greenery" title="Restore, enrich, interpret."><StageCols stages={restoreEnrichInterpret} /></Section>;
    case "learning-play":
      return (
        <Section eyebrow="Learning through play" title="Serious ideas, playful formats, for every age.">
          <LearningTabs />
        </Section>
      );
    case "carbon-terms":
      return (
        <Section eyebrow="Carbon and biodiversity assessment" title="Clarity before claims: three terms often confused.">
          <div className="grid grid-3">
            {carbonTerms.map((t, i) => (
              <Reveal className="term" key={t.term} delay={i * 0.1}>
                <h3>{t.term}</h3><p>{t.text}</p><span className="chip chip--gold">{t.unit}</span>
              </Reveal>
            ))}
          </div>
          <h3 className="process-title">How an assessment runs</h3>
          <ol className="process">
            {["Scope & boundary", "Tree inventory & species ID", "Biomass / stock estimation", "Flora, fauna & habitat baseline", "GIS mapping (where available)", "Report & monitoring plan"].map((s) => <li key={s}>{s}</li>)}
          </ol>
        </Section>
      );
    case "digital":
      return (
        <Section eyebrow="Interpretation that goes digital" title="From a signboard at the gate to a learning journey.">
          <div className="split">
            <ul className="check-list">
              <li>A QR code on each species sign opens that species&apos; profile on the visitor&apos;s phone</li>
              <li>Bilingual content (Marathi and English) for signage and digital profiles</li>
              <li>A biodiversity website that records what the site holds and grows with every survey</li>
              <li>Design support for eco-centres and interpretation centres</li>
            </ul>
            <Reveal variant="img" className="frame" style={{ aspectRatio: "4 / 3" }}>
              <Img src="/images/gallery/nature-education-session-lined-pond" alt="Students learning around a lined pond on a restoration site" sizes="(max-width: 900px) 100vw, 45vw" />
            </Reveal>
          </div>
        </Section>
      );
    case "experiences":
      return (
        <>
          <Section eyebrow="Within reach of Nagpur" title="Example destinations for safaris, trails and excursions.">
            <ul className="pill-list">{destinations.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className="note" style={{ marginTop: 18 }}>Every trip follows park rules, uses authorised bookings and leaves no trace.</p>
          </Section>
          <section className="section">
            <div className="container">
              <SectionHead eyebrow="Learning through play" title="Serious ideas, playful formats, for every age." />
              <LearningTabs />
            </div>
          </section>
        </>
      );
    case "equipment": {
      const field = products.filter((p) => p.category === "field" && p.slug !== "mobile-water-purification");
      return (
        <>
          <Section eyebrow="Field equipment for forest and wildlife management" title="Equipped for the field.">
            <ul className="pill-list">{field.map((p) => <li key={p.slug}><Link href={`/products/${p.slug}/`}>{p.name}</Link></li>)}</ul>
            <p className="muted" style={{ marginTop: 18 }}>Matched to the task: survey, patrol, monitoring or education.</p>
          </Section>
          <section className="section section--dark">
            <div className="container split">
              <div>
                <SectionHead eyebrow="Mobile water purification" title="Safe drinking water, wherever the need is." />
                <h3>{galmobile.name}</h3>
                <ul className="check-list" style={{ marginTop: 18 }}>{galmobile.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className="note" style={{ marginTop: 16 }}>{galmobile.note}</p>
                <Link className="text-link" href="/products/mobile-water-purification/">Product details &amp; enquiry <span className="arrow"><IconArrow /></span></Link>
              </div>
              <Reveal className="flow-card" aria-label={`Process: ${galmobile.flow.join(", ")}`}>
                <span className="flow-card__icon"><IconWater /></span>
                <ol>
                  {galmobile.flow.map((f, i) => (
                    <li key={f} style={{ "--i": i }}><span>0{i + 1}</span>{f}</li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </section>
          <Section eyebrow="Sustainable products and kits" title="Small swaps that carry a big message.">
            <div className="grid grid-3">
              {categories.filter((c) => c.id !== "field").map((c, i) => (
                <Reveal key={c.id} delay={i * 0.08}>
                  <Link className="cat-card" href={`/products/?category=${c.id}`}>
                    <h3>{c.name}</h3><p>{c.text}</p><span className="text-link">View <span className="arrow"><IconArrow /></span></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Section>
        </>
      );
    }
    default:
      return null;
  }
}
