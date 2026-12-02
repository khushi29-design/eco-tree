/**
 * ImpactDashboard.jsx — reported project figures as an animated dashboard.
 * Numbers come ONLY from src/data/projects.js (never typed in here), so they stay in step with the rest of the site.
 */
import Link from "next/link";
import Counter, { useCountUp } from "@/components/Counter";
import SectionHead from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { IconArrow, IconTree, IconButterfly, IconPin } from "@/components/Icons";
import { projects, infrastructure } from "@/data/projects";

const nis = projects.find((p) => p.slug === "nisargavedh");
const ret = projects.find((p) => p.slug === "ret-conservation-park");
const fig = (p, word) => p.figures.find((f) => f.label.includes(word));

function SurvivalRing({ figure }) {
  const { ref, shown, final, started } = useCountUp({ value: figure.value, suffix: figure.suffix, duration: 2200 });
  const R = 52, C = 2 * Math.PI * R;
  return (
    <div className="ring" ref={ref}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d5b879" /><stop offset="1" stopColor="#a8c3a0" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={R} className="ring__track" />
        <circle cx="60" cy="60" r={R} className="ring__bar" strokeDasharray={C}
          style={{ strokeDashoffset: started ? C * (1 - figure.value / 100) : C }} transform="rotate(-90 60 60)" />
      </svg>
      <div className="ring__value" aria-label={final}><span aria-hidden="true">{shown}</span></div>
    </div>
  );
}

export default function ImpactDashboard({ heading = true, showLink = true }) {
  const acres = fig(nis, "acres"), trees = fig(nis, "trees"), survival = fig(nis, "survival"), birds = fig(nis, "bird");
  const done = infrastructure.filter((i) => i.status === "Completed").length;

  return (
    <section className="section section--dark impact" id="impact" aria-labelledby={heading ? "impact-title" : undefined} aria-label={heading ? undefined : "Impact figures"}>
      <div className="impact__glow" aria-hidden="true" />
      <div className="container">
        {heading && (
          <SectionHead id="impact-title" eyebrow="Impact" title="Measured by what survives."
            intro="Not saplings planted, but trees still alive. Every number we report is labelled for what it is."
            action={showLink ? { href: "/impact/", label: "Full impact report" } : undefined} />
        )}

        <div className="impact-grid">
          <Reveal className="impact-card impact-card--ring">
            <SurvivalRing figure={survival} />
            <div>
              <h3>{survival.label[0].toUpperCase() + survival.label.slice(1)}</h3>
              <p>Water, soil and protection planned before planting.</p>
            </div>
          </Reveal>

          <Reveal className="impact-card impact-card--trees" delay={0.08}>
            <span className="impact-card__icon"><IconTree /></span>
            <Counter value={trees.value} suffix={trees.suffix} className="impact-card__num" />
            <h3>{trees.label[0].toUpperCase() + trees.label.slice(1)}</h3>
          </Reveal>

          <Reveal className="impact-card" delay={0.16}>
            <span className="impact-card__icon"><IconPin /></span>
            <Counter value={acres.value} suffix={acres.suffix} className="impact-card__num" />
            <h3>{acres.label[0].toUpperCase() + acres.label.slice(1)}</h3>
          </Reveal>

          <Reveal className="impact-card" delay={0.24}>
            <span className="impact-card__icon"><IconButterfly /></span>
            <Counter value={birds.value} suffix={birds.suffix} className="impact-card__num" />
            <h3>{birds.label[0].toUpperCase() + birds.label.slice(1)}</h3>
          </Reveal>

          <Reveal className="impact-card impact-card--wide" delay={0.1}>
            <div className="impact-card__head">
              <span className="chip chip--dark">{ret.name} · {ret.shortLocation}</span>
            </div>
            <dl className="impact-mini">
              {ret.figures.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd><Counter value={f.value} decimals={f.decimals || 0} suffix={f.suffix} /></dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="impact-card impact-card--wide" delay={0.18}>
            <div className="impact-card__head">
              <span className="chip chip--dark">Field implementation</span>
              <strong className="impact-card__ratio">{done} / {infrastructure.length} completed</strong>
            </div>
            <ol className="segments" aria-label="Field implementation status">
              {infrastructure.map((it, i) => (
                <li key={it.title} className={it.status === "Completed" ? "is-done" : ""} style={{ "--i": i }}>
                  <span className="segments__bar" />
                  <span className="segments__label">{it.title}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <p className="note impact__note">
          {nis.figureLabel}: {nis.name}, {nis.shortLocation}, unless marked otherwise.
          {showLink && <> <Link href="/impact/" className="text-link">See the full picture <span className="arrow"><IconArrow /></span></Link></>}
        </p>
      </div>
    </section>
  );
}
