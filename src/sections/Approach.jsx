/** Approach.jsx — "how it works" in four connected steps (the eight-step method, condensed). */
import SectionHead from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { useReveal } from "@/animations/useReveal";
import { IconSearch, IconCompass, IconTree, IconCheck } from "@/components/Icons";
import { approach } from "@/data/nature";

const ICONS = [IconSearch, IconCompass, IconTree, IconCheck];

export default function Approach({ showLink = true }) {
  const line = useReveal({ threshold: 0.3 });
  return (
    <section className="section approach" aria-labelledby="approach-title">
      <div className="container">
        <SectionHead id="approach-title" eyebrow="Our approach" title="Plan it once. Do it right. Prove it."
          intro="Every site follows the same closed loop, so nothing is left to chance."
          action={showLink ? { href: "/about/#method", label: "The full eight-step method" } : undefined} />
        <ol className="steps" ref={line}>
          <span className="steps__line" aria-hidden="true"><span /></span>
          {approach.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" className="step" key={s.step} delay={0.15 + i * 0.15}>
                <span className="step__node"><Icon /></span>
                <span className="step__num">0{i + 1}</span>
                <h3>{s.step}</h3>
                <p>{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
