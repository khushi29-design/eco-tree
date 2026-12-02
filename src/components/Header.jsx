/**
 * Header.jsx — floating glass navigation.
 * - transparent at the top of dark heroes, frosted glass once you scroll
 * - hides while scrolling down, returns when scrolling up
 * - full-screen menu on phones and tablets (focus stays inside, Esc closes)
 */
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/data/navigation";
import { company } from "@/data/company";
import { asset } from "@/utils/asset";
import { whatsappLink, mailLink, telLink } from "@/utils/links";
import { IconArrow } from "./Icons";

export default function Header() {
  const router = useRouter();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      if (y > 320 && y > last + 6) setHidden(true);
      else if (y < last - 6 || y < 320) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [router.asPath]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
  }, [open]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape" && open) { setOpen(false); toggleRef.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // pages that start on a light background need the glass bar from the top
  const lightTop = ["/products/[slug]", "/404"].includes(router.pathname);
  const isCurrent = (href) => router.asPath.startsWith(href);

  return (
    <header className={`site-header ${solid || lightTop ? "is-solid" : ""} ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${company.shortName}, home`}>
          <img src={asset("/images/logo/ecotree-logics-mark-light.png")} alt="" width="54" height="42" />
          <span className="brand-text">EcoTree<span>Logics</span></span>
        </Link>

        <nav className="main-nav" aria-label="Main">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link className="nav-link" href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Link href="/contact/" className="btn btn--primary btn--sm header-cta">Contact <span className="arrow"><IconArrow width="16" height="16" /></span></Link>
          <button ref={toggleRef} className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </div>

      <div className="mobile-menu" id="mobile-menu" inert={!open} data-lenis-prevent>
        <nav aria-label="Mobile">
          <ul>
            <li style={{ "--i": 0 }}><Link href="/" aria-current={router.asPath === "/" ? "page" : undefined}>Home</Link></li>
            {mainNav.map((item, i) => (
              <li key={item.href} style={{ "--i": i + 1 }}>
                <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}</Link>
              </li>
            ))}
            <li style={{ "--i": mainNav.length + 1 }}><Link href="/contact/">Contact</Link></li>
          </ul>
        </nav>
        <div className="mobile-menu__foot">
          <a href={mailLink()}>{company.contact.email}</a>
          <a href={telLink}>{company.contact.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
    </header>
  );
}
