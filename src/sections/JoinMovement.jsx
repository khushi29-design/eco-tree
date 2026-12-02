/** JoinMovement.jsx — homepage call to action: four real ways to take part. */
import Link from "next/link";
import Img from "@/components/Img";
import { Reveal, SplitWords } from "@/components/Reveal";
import { IconArrow, IconTree, IconCompass, IconLeaf, IconWhatsApp } from "@/components/Icons";
import { closingCta } from "@/data/company";
import { whatsappLink } from "@/utils/links";

const ACTIONS = [
  { icon: IconTree, title: "Restore a site", text: "Land, campus or CSR goal: we will walk it with you.", href: "/contact/?type=project" },
  { icon: IconCompass, title: "Plan a nature experience", text: "Trails, safaris and corporate outings near Nagpur.", href: "/capabilities/nature-experiences-learning-play/" },
  { icon: IconLeaf, title: "Eco products & kits", text: "Seed pens, CSR kits and field equipment.", href: "/products/" },
  { icon: IconWhatsApp, title: "Talk to the team", text: "Quick questions? Message us on WhatsApp.", href: whatsappLink(), external: true },
];

export default function JoinMovement() {
  return (
    <section className="join on-dark" aria-labelledby="join-title">
      <div className="join__media" aria-hidden="true">
        <Img src="/images/nature/forest-path-morning-light" alt="" sizes="100vw" />
      </div>
      <div className="container join__inner">
        <div className="join__head">
          <Reveal as="p" className="eyebrow">Join the movement</Reveal>
          <SplitWords as="h2" id="join-title" className="display" text="Start with one site." />
          <Reveal as="p" className="lead" delay={0.15}>{closingCta.text.replace(/^Start with one site\.\s*/, "")}</Reveal>
        </div>
        <ul className="join__actions">
          {ACTIONS.map((a, i) => {
            const Icon = a.icon;
            const inner = (
              <>
                <span className="join__icon"><Icon width="22" height="22" /></span>
                <span className="join__text"><strong>{a.title}</strong><small>{a.text}</small></span>
                <span className="join__arrow"><IconArrow width="18" height="18" /></span>
              </>
            );
            return (
              <Reveal as="li" key={a.title} delay={0.1 + i * 0.08}>
                {a.external
                  ? <a className="join__action" href={a.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                  : <Link className="join__action" href={a.href}>{inner}</Link>}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
