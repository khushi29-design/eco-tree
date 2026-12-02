/** CtaBand.jsx — the compact closing invitation used at the end of inner pages. */
import Link from "next/link";
import { Reveal, SplitWords } from "@/components/Reveal";
import { IconArrow, IconWhatsApp } from "@/components/Icons";
import { whatsappLink } from "@/utils/links";

export default function CtaBand({ title = "Start with one site.", text = "Tell us about your land, campus or CSR goal. We will walk it with you and propose only what it needs.", href = "/contact/", label = "Talk to our team" }) {
  return (
    <section className="cta-band" aria-label="Get in touch">
      <div className="container">
        <div className="cta-band__inner on-dark">
          <div>
            <SplitWords as="h2" text={title} />
            <Reveal as="p" className="lead" delay={0.1}>{text}</Reveal>
          </div>
          <Reveal className="btn-row" delay={0.2}>
            <Link href={href} className="btn btn--primary">{label} <span className="arrow"><IconArrow /></span></Link>
            <a href={whatsappLink()} className="btn btn--ghost-light" target="_blank" rel="noopener noreferrer"><IconWhatsApp width="18" height="18" /> WhatsApp</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
