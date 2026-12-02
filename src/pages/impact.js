/** Impact — the dashboard of reported figures, field work, a before/after and the national context (with sources). */
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import BeforeAfter from "@/components/BeforeAfter";
import Counter from "@/components/Counter";
import { Reveal } from "@/components/Reveal";
import ImpactDashboard from "@/sections/ImpactDashboard";
import CtaBand from "@/sections/CtaBand";
import { problemStats, problemClosing } from "@/data/company";
import { pageSeo } from "@/data/seo";
import { breadcrumbSchema } from "@/utils/schema";

const crumbs = [{ label: "Home", href: "/" }, { label: "Impact", href: "/impact/" }];

/* Bars are drawn only where the published figure is itself a share of a whole. */
const BARS = {
  0: { pct: 29.7, caption: "29.7% of land under degradation" },
  1: { pct: (751 / 6746) * 100, caption: "751 of 6,746 assessment units" },
  2: { pct: (25.17 / 33.33) * 100, caption: "25.17% against a one-third goal", goal: true },
};

export default function Impact() {
  return (
    <>
      <Seo title={pageSeo.impact.title} description={pageSeo.impact.description} path="/impact/" schema={breadcrumbSchema(crumbs)} />
      <PageHero crumbs={crumbs} eyebrow="Impact" title="The numbers on the ground."
        intro="Survival, not saplings planted, is the measure. Every number we report is labelled: target, estimate, completed output or independently verified."
        image="/images/forest/aerial-view-native-plantation-trenches" imageAlt="Aerial view of young native trees on a restored plantation" />

      <ImpactDashboard heading={false} showLink={false} />

      <section className="section">
        <div className="container split">
          <BeforeAfter before="/images/projects/nursery-site-before.webp" after="/images/projects/nursery-site-after-shade-net.webp"
            beforeAlt="Nursery site before work" afterAlt="Completed shade-net nursery on the same site" />
          <div>
            <SectionHead eyebrow="Transformation" title="A nursery site, before and after."
              intro="Drag to compare. Nursery development raises the native planting stock that restoration depends on." />
          </div>
        </div>
      </section>

      <section className="section section--stone">
        <div className="container">
          <SectionHead eyebrow="Why it matters" title="The targets are national. The delivery is local." intro={problemClosing} />
          <div className="context">
            {problemStats.map((s, i) => {
              const bar = BARS[i];
              return (
                <Reveal className="context__card" key={i} delay={i * 0.07}>
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} display={s.display} className="context__num" />
                  <p>{s.text}</p>
                  {bar && (
                    <div className={`meter ${bar.goal ? "meter--goal" : ""}`} role="img" aria-label={bar.caption}>
                      <span style={{ "--w": `${Math.min(bar.pct, 100)}%` }} />
                    </div>
                  )}
                  <small>Source: {s.source}</small>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
