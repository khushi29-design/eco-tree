/** AboutIntro.jsx — "who we are" in a few seconds: one heading, two sentences, four disciplines, one photo. */
import Link from "next/link";
import Img from "@/components/Img";
import { Reveal, SplitWords } from "@/components/Reveal";
import { IconArrow, IconTree, IconWater, IconBook, IconCarbon } from "@/components/Icons";
import { fourDisciplines } from "@/data/company";

const ICONS = [IconTree, IconWater, IconBook, IconCarbon];

export default function AboutIntro() {
  return (
    <section className="section about-intro" id="about" aria-labelledby="about-title">
      <div className="container split">
        <div>
          <Reveal as="p" className="eyebrow">About EcoTree Logics</Reveal>
          <SplitWords as="h2" id="about-title" text="We restore the land, water and life a place depends on." />
          <Reveal as="p" className="lead" delay={0.1}>
            EcoTree Logics is an environmental solutions company from Nagpur. We bring four disciplines that are usually bought separately into one team, one plan, and measure success by what survives.
          </Reveal>

          <ul className="disciplines">
            {fourDisciplines.map((d, i) => {
              const Icon = ICONS[i];
              return (
                <Reveal as="li" key={d.name} delay={0.15 + i * 0.07}>
                  <span className="disciplines__icon"><Icon /></span>
                  <span><strong>{d.name}</strong><small>{d.text}</small></span>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={0.4}>
            <Link className="text-link" href="/about/">More about us <span className="arrow"><IconArrow /></span></Link>
          </Reveal>
        </div>

        <div className="about-intro__visual">
          <Reveal variant="img" className="frame about-intro__photo">
            <Img src="/images/forest/sunset-over-restored-plantation-nagpur" alt="Evening light over a restored native plantation near Nagpur" sizes="(max-width: 900px) 100vw, 45vw" />
          </Reveal>
          <Reveal className="about-intro__badge" delay={0.5}>
            <span className="chip chip--gold">Field photo</span>
            <strong>Project Nisargavedh</strong>
            <small>Wakeshwar, Nagpur</small>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
