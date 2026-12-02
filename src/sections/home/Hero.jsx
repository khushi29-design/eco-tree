/**
 * Hero.jsx — homepage opening: "living particles" (src/three/HeroScene.js) behind a short headline.
 *
 * - Thousands of particles flow between a leaf, a tree, a water drop, a butterfly and the Earth,
 *   each paired with a real fact from the project data. Move the cursor to disturb them; click to transform.
 * - The headline is plain HTML, so it shows instantly and is read by search engines.
 * - Three.js is downloaded only after the page has loaded (dynamic import).
 * - No WebGL? A still photograph is shown instead. Reduced motion? A still form, changed only by the buttons.
 * - Rendering pauses whenever the hero is scrolled out of view or the tab is hidden.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Img from "@/components/Img";
import { IconArrow, IconArrowDown } from "@/components/Icons";
import { prefersReducedMotion } from "@/animations/useReveal";
import { company } from "@/data/company";
import { projects } from "@/data/projects";

const nis = projects.find((p) => p.slug === "nisargavedh");
const fig = (word) => {
  const f = nis.figures.find((x) => x.label.includes(word));
  return { value: `${f.value.toLocaleString("en-IN")}${f.suffix}`, label: f.label };
};

/* one caption per particle form, in the same order as FORMS in HeroScene.js */
const CAPTIONS = [
  { name: "Leaf", value: fig("survival").value, text: `${fig("survival").label}, Project Nisargavedh` },
  { name: "Forest", value: fig("trees").value, text: `${fig("trees").label}` },
  { name: "Water", value: "Slow · Sink · Store", text: "Ridge-to-valley water conservation" },
  { name: "Life", value: fig("bird").value, text: `${fig("bird").label}` },
  { name: "Earth", value: "One Earth", text: "Every site is part of one shared planet" },
];

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
}

export default function Hero() {
  const section = useRef(null);
  const canvas = useRef(null);
  const stage = useRef(null);
  const sceneRef = useRef(null);
  const [mode, setMode] = useState("loading"); // loading | 3d | fallback
  const [form, setForm] = useState(0);

  useEffect(() => {
    if (!webglAvailable()) { setMode("fallback"); return; }
    let scene, disposed = false, io, raf, visible = true;
    const reduced = prefersReducedMotion();
    const small = window.matchMedia("(max-width: 760px)").matches;
    const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;

    const onPointer = (e) => scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = section.current?.offsetHeight || window.innerHeight;
        const p = Math.min(Math.max(window.scrollY / h, 0), 1);
        scene?.setProgress(p);
        if (stage.current) stage.current.style.opacity = String(1 - p * 0.85);
      });
    };
    const onVisibility = () => scene?.setActive(!document.hidden && visible);

    import("@/three/HeroScene").then(({ createHeroScene }) => {
      if (disposed || !canvas.current) return;
      try {
        scene = createHeroScene(canvas.current, { reducedMotion: reduced, quality: small || weak ? "low" : "high", onChange: setForm });
      } catch {
        setMode("fallback");
        return;
      }
      sceneRef.current = scene;
      setMode("3d");
      if (!reduced) section.current.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; onVisibility(); }, { threshold: 0 });
      io.observe(section.current);
      onScroll();
    }).catch(() => setMode("fallback"));

    const el = section.current;
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io?.disconnect();
      el?.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      scene?.dispose();
      sceneRef.current = null;
    };
  }, []);

  // clicking empty space in the hero transforms the particles
  const onHeroClick = (e) => {
    if (e.target.closest("a, button")) return;
    sceneRef.current?.next();
  };

  const scrollNext = (e) => {
    e.preventDefault();
    const target = document.getElementById("about");
    if (window.__lenis) window.__lenis.scrollTo(target, { offset: -20 });
    else target?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const cap = CAPTIONS[form];

  return (
    <section ref={section} className={`hero on-dark hero--${mode}`} aria-labelledby="hero-title" onClick={onHeroClick}>
      <div className="hero__stage" ref={stage} aria-hidden="true">
        <div className="hero__fallback">
          <Img src="/images/nature/misty-forest-valley" alt="" priority sizes="100vw" />
        </div>
        <div className={`hero__aura hero__aura--${form}`} />
        <canvas ref={canvas} className="hero__canvas" />
        <div className="hero__vignette" />
      </div>

      <div className="container hero__content">
        <p className="hero__kicker"><span className="hero__dot" />Ecological restoration · Nagpur, Maharashtra</p>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__line"><span>Growing a greener</span></span>{" "}
          <span className="hero__line"><span>future through</span></span>{" "}
          <span className="hero__line"><span><em>ecological intelligence.</em></span></span>
        </h1>
        <p className="hero__sub">{company.hero.intro}</p>
        <div className="btn-row hero__actions">
          <Link href="/projects/" className="btn btn--primary">Explore our work <span className="arrow"><IconArrow /></span></Link>
          <Link href="/impact/" className="btn btn--ghost-light">Discover our impact</Link>
        </div>
      </div>

      {mode === "3d" && (
        <div className="morph" aria-label="Forms of nature">
          <div className="morph__caption" key={form} aria-live="polite">
            <span className="morph__value">{cap.value}</span>
            <span className="morph__text">{cap.text}</span>
          </div>
          <div className="morph__tabs" role="group" aria-label="Choose a form">
            {CAPTIONS.map((c, i) => (
              <button key={c.name} className={i === form ? "is-active" : ""} aria-pressed={i === form}
                onClick={() => sceneRef.current?.goTo(i)}>
                <span className="morph__bar" />{c.name}
              </button>
            ))}
          </div>
          <p className="morph__hint">Move your cursor through the particles · click to transform</p>
        </div>
      )}

      <div className="container hero__foot">
        <p className="hero__tagline">{company.tagline}</p>
        <a href="#about" className="hero__scroll" onClick={scrollNext}>
          <span>Scroll</span><IconArrowDown width="16" height="16" />
        </a>
      </div>
    </section>
  );
}
