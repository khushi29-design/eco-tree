/**
 * ServicesGrid.jsx — the eight capabilities as a bento grid.
 * The first four get a photograph; the rest are compact icon cards. Used on the homepage and /capabilities/.
 */
import Link from "next/link";
import Img from "@/components/Img";
import { Reveal } from "@/components/Reveal";
import { capabilityIcons, IconArrow } from "@/components/Icons";
import { capabilities } from "@/data/capabilities";

export default function ServicesGrid({ featured = 4 }) {
  return (
    <div className="services">
      {capabilities.map((c, i) => {
        const Icon = capabilityIcons[c.letter];
        const big = i < featured;
        return (
          <Reveal key={c.slug} className={`service ${big ? "service--photo" : "service--compact"}`} delay={(i % 4) * 0.07}>
            <Link href={`/capabilities/${c.slug}/`} className="service__link">
              {big && (
                <div className="service__media">
                  <Img src={c.image} alt="" sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                </div>
              )}
              <div className="service__body">
                <span className="service__icon"><Icon /></span>
                <h3>{c.title}</h3>
                <p>{c.oneLine}</p>
                <span className="service__more" aria-hidden="true"><IconArrow /></span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
