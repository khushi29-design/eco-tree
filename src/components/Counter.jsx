/**
 * Counter.jsx — a number that counts up when it scrolls into view.
 * The final number is in the HTML from the start (good for SEO and screen readers);
 * the animation only runs for sighted visitors who have not asked for reduced motion.
 *
 * <Counter value={56500} suffix="+" />           → just the animated number
 * <Stat value label source />                     → number with a label (and optional source)
 */
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/animations/useReveal";

const fmt = (n, decimals) => n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export function useCountUp({ value, decimals = 0, prefix = "", suffix = "", display, duration = 2000 }) {
  const ref = useRef(null);
  const final = display || `${prefix}${fmt(value ?? 0, decimals)}${suffix}`;
  const [shown, setShown] = useState(final);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (display || value == null || prefersReducedMotion()) { setStarted(true); return; }
    let raf, done = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done) return;
      done = true;
      setStarted(true);
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        setShown(`${prefix}${fmt(value * eased, decimals)}${suffix}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setShown(`${prefix}${fmt(0, decimals)}${suffix}`);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, decimals, prefix, suffix, display, duration]);

  return { ref, shown, final, started };
}

export default function Counter(props) {
  const { ref, shown, final } = useCountUp(props);
  return (
    <span ref={ref} className={props.className} aria-label={final}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

export function Stat({ label, source, ...props }) {
  return (
    <div className="stat">
      <Counter {...props} className="stat__value" />
      {label && <div className="stat__label">{label}</div>}
      {source && <div className="stat__source">Source: {source}</div>}
    </div>
  );
}
