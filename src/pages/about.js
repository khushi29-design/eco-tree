/** About Us — purpose, the problem we solve, what the name means, how we work and who we serve. */
import { useState } from "react";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import MethodCircle from "@/components/MethodCircle";
import Img from "@/components/Img";
import { Reveal } from "@/components/Reveal";
import CtaBand from "@/sections/CtaBand";
import { pageSeo } from "@/data/seo";
import { company, rootCauses, rootCauseThread, philosophy, fourDisciplines, uniqueClosing, clients } from "@/data/company";
import { breadcrumbSchema, articleSchema } from "@/utils/schema";

const crumbs = [{ label: "Home", href: "/" }, { label: "About", href: "/about/" }];

function NameMeaning() {
  const [tab, setTab] = useState(0);
  const g = philosophy[tab];
  return (
    <div className="name-meaning">
      <div className="name-tabs" role="tablist" aria-label="What the name stands for">
        {philosophy.map((p, i) => (
          <button key={p.word} role="tab" id={`name-tab-${i}`} aria-selected={tab === i} aria-controls="name-panel" onClick={() => setTab(i)}>
            <strong>{p.word}</strong><small>{p.label}</small>
          </button>
        ))}
      </div>
      <div className="name-panel" role="tabpanel" id="name-panel" aria-labelledby={`name-tab-${tab}`} key={tab}>
        {g.items.map((it, i) => (
          <div className="name-item" key={it.title} style={{ "--i": i }}>
            <span className="name-item__letter" aria-hidden="true">{it.letter}</span>
            <div><h3>{it.title}</h3><p>{it.text}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <>
      <Seo title={pageSeo.about.title} description={pageSeo.about.description} path="/about/"
        schema={[breadcrumbSchema(crumbs), articleSchema({ title: pageSeo.about.title, description: pageSeo.about.description, path: "/about/" })]} />

      <PageHero crumbs={crumbs} eyebrow="About EcoTree Logics" title={company.belief} intro={company.positioning}
        image="/images/forest/sunset-over-restored-plantation-nagpur" imageAlt="Sunset over a restored native plantation near Nagpur" />

      {/* Purpose */}
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Natural security" title="What a community, an industry or a city depends on." intro={company.naturalSecurity} />
            <div className="vm-grid">
              <Reveal className="vm-card"><span className="chip">Vision</span><p>{company.vision}</p></Reveal>
              <Reveal className="vm-card" delay={0.1}><span className="chip chip--gold">Mission</span><p>{company.mission}</p></Reveal>
            </div>
          </div>
          <Reveal variant="img" className="frame about-photo">
            <Img src="/images/gallery/volunteers-building-gabion-structure" alt="Volunteers building a stone gabion structure on a restoration site" sizes="(max-width: 900px) 100vw, 45vw" />
          </Reveal>
        </div>
      </section>

      {/* The problem behind the problem */}
      <section className="section section--stone">
        <div className="container">
          <SectionHead eyebrow="Why we exist" title="The problem behind the problem." intro={rootCauseThread} />
          <div className="causes">
            {rootCauses.map((r, i) => (
              <Reveal className="cause" key={r.reported} delay={(i % 2) * 0.08}>
                <p className="cause__reported">{r.reported}</p>
                <p className="cause__root"><span>Root cause</span>{r.cause}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Name */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What's in a name" title="ECO · TREE · LOGICS" intro="What we do, how we work, and why it matters for the years ahead." />
          <NameMeaning />
        </div>
      </section>

      {/* Method */}
      <section className="section section--dark" id="method">
        <div className="container">
          <SectionHead eyebrow="How we work" title="A closed loop, not a straight line."
            intro="Eight steps in every engagement: assess, design, implement, interpret, monitor, then learn and adapt." />
          <MethodCircle />
        </div>
      </section>

      {/* Disciplines + clients */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why we are different" title="Four disciplines, rarely contracted together." intro={uniqueClosing} />
          <div className="grid grid-4">
            {fourDisciplines.map((d, i) => (
              <Reveal className="discipline-card" key={d.name} delay={i * 0.07}>
                <span className="discipline-card__num">0{i + 1}</span>
                <h3>{d.name}</h3>
                <p>{d.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="serve">
            <Reveal as="h3">Who we work with</Reveal>
            <Reveal delay={0.1}><ul className="pill-list">{clients.map((c) => <li key={c}>{c}</li>)}</ul></Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
