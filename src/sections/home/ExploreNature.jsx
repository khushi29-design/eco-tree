/**
 * ExploreNature.jsx — six short nature stories on a horizontal track.
 * Desktop: the section pins and the track glides sideways as you scroll (GSAP ScrollTrigger).
 * Phones, tablets and reduced motion: a native swipe carousel with snap points.
 * Stories and photos: src/data/nature.js
 */
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Img from "@/components/Img";
import { Reveal, SplitWords } from "@/components/Reveal";
import { IconArrow } from "@/components/Icons";
import { natureStories } from "@/data/nature";

gsap.registerPlugin(ScrollTrigger);

export default function ExploreNature() {
  const section = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current;
      const distance = () => Math.max(0, el.scrollWidth - el.parentElement.clientWidth);
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (st) => { if (bar.current) bar.current.style.transform = `scaleX(${st.progress})`; },
        },
      });
      // gentle parallax inside each photo
      el.querySelectorAll(".story__media img").forEach((img) => {
        gsap.fromTo(img, { xPercent: -6 }, {
          xPercent: 6, ease: "none",
          scrollTrigger: { trigger: img.closest(".story"), containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
      });
      section.current.classList.add("is-pinned");
      return () => section.current?.classList.remove("is-pinned");
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="explore section--dark" ref={section} aria-labelledby="explore-title">
      <div className="container explore__head">
        <div>
          <Reveal as="p" className="eyebrow">Explore nature</Reveal>
          <SplitWords as="h2" id="explore-title" text="The ideas behind every site we restore." />
        </div>
        <div className="explore__progress" aria-hidden="true"><span ref={bar} /></div>
      </div>

      <div className="explore__viewport">
        <ul className="explore__track" ref={track}>
          {natureStories.map((s, i) => (
            <li className="story" key={s.id}>
              <Link href={s.href} className="story__link">
                <div className="story__media">
                  <Img src={s.image} alt={s.alt} sizes="(max-width: 1024px) 82vw, 34vw" />
                  {s.stock && <span className="photo-credit">Illustrative photo · Unsplash</span>}
                </div>
                <div className="story__body">
                  <span className="story__num">{String(i + 1).padStart(2, "0")} · {s.eyebrow}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="story__cta">{s.cta} <IconArrow width="16" height="16" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
