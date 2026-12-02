/**
 * Footer.jsx — compact footer: brand, short description, navigation, contact, social, copyright.
 * Links: src/data/navigation.js · contact details and social URLs: src/data/company.js
 * Social icons appear automatically once a URL is filled in there.
 */
import Link from "next/link";
import { company } from "@/data/company";
import { footerNav } from "@/data/navigation";
import { whatsappLink, telLink, mailLink } from "@/utils/links";
import { asset } from "@/utils/asset";
import { IconMail, IconPhone, IconPin, IconWhatsApp, IconInstagram, IconLinkedIn, IconYouTube, IconFacebook, IconArrowUp } from "./Icons";

const SOCIAL = { instagram: ["Instagram", IconInstagram], linkedin: ["LinkedIn", IconLinkedIn], youtube: ["YouTube", IconYouTube], facebook: ["Facebook", IconFacebook] };

export default function Footer() {
  const { contact } = company;
  const social = Object.entries(company.social).filter(([name, url]) => url && SOCIAL[name]);
  const toTop = (e) => {
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("main")?.focus?.({ preventScroll: true });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="footer-logo" aria-label={`${company.shortName}, home`}>
              <img src={asset("/images/logo/ecotree-logics-mark-light.png")} alt="" width="54" height="42" loading="lazy" />
              <span>EcoTree Logics</span>
            </Link>
            <p>{company.positioning}</p>
            <ul className="footer-social" aria-label="Connect with EcoTree Logics">
              {social.map(([name, url]) => {
                const [label, Icon] = SOCIAL[name];
                return <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon width="18" height="18" /></a></li>;
              })}
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><IconWhatsApp width="18" height="18" /></a></li>
              <li><a href={mailLink()} aria-label="Email"><IconMail width="18" height="18" /></a></li>
            </ul>
          </div>

          {footerNav.map((col) => (
            <nav className="footer-col" key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>{col.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </nav>
          ))}

          <div className="footer-col footer-contact">
            <h2>Contact</h2>
            <ul>
              <li><a href={mailLink()}><IconMail width="17" height="17" />{contact.email.split("@")[0]}@<wbr />{contact.email.split("@")[1]}</a></li>
              <li><a href={telLink}><IconPhone width="17" height="17" />{contact.phoneDisplay}</a></li>
              <li><span><IconPin width="17" height="17" />{contact.location}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {company.name}</p>
          <p className="footer-tagline">{company.tagline}</p>
          <a href="#main" className="footer-top" onClick={toTop}>Back to top <IconArrowUp width="15" height="15" /></a>
        </div>
      </div>
    </footer>
  );
}
