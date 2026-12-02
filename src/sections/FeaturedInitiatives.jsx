/** FeaturedInitiatives.jsx — the two flagship projects as large image cards. Content: src/data/projects.js */
import Link from "next/link";
import Img from "@/components/Img";
import { Reveal } from "@/components/Reveal";
import { IconArrow, IconPin } from "@/components/Icons";
import { projects } from "@/data/projects";

const fmt = (f) => `${f.value.toLocaleString("en-IN", { minimumFractionDigits: f.decimals || 0 })}${f.suffix}`;

export default function FeaturedInitiatives() {
  return (
    <div className="initiatives">
      {projects.map((p, i) => (
        <Reveal key={p.slug} className="initiative" delay={i * 0.12}>
          <Link href={`/projects/${p.slug}/`} className="initiative__link">
            <div className="initiative__media">
              <Img src={p.heroImage} alt={p.heroAlt} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="initiative__body">
              <span className="chip chip--dark"><IconPin width="14" height="14" />{p.shortLocation}</span>
              <h3>{p.name}</h3>
              <p>{p.tagline}.</p>
              <dl className="initiative__figures">
                {p.figures.slice(0, 3).map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{fmt(f)}</dd></div>
                ))}
              </dl>
              <span className="initiative__cta">Explore project <IconArrow width="16" height="16" /></span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
