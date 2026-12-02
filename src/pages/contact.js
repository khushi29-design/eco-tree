/**
 * Contact — four enquiry types, email, phone and WhatsApp.
 * Links like /contact/?type=product&subject=Seed%20Pens open the right form, pre-filled.
 */
import { useRouter } from "next/router";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import EnquiryForm, { ENQUIRY_TYPES } from "@/components/EnquiryForm";
import { IconMail, IconPhone, IconPin, IconWhatsApp } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { company, closingCta } from "@/data/company";
import { pageSeo, SITE_URL } from "@/data/seo";
import { breadcrumbSchema } from "@/utils/schema";
import { whatsappLink, telLink, mailLink } from "@/utils/links";

const crumbs = [{ label: "Home", href: "/" }, { label: "Contact", href: "/contact/" }];
const contactPage = { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact EcoTree Logics", url: `${SITE_URL}/contact/`, about: { "@id": `${SITE_URL}/#organization` } };

export default function Contact() {
  const { query, isReady } = useRouter();
  const type = isReady && ENQUIRY_TYPES.some((t) => t.id === query.type) ? query.type : "general";
  const preset = isReady && typeof query.subject === "string" ? query.subject : "";
  const c = company.contact;
  const methods = [
    { icon: IconMail, label: "Email", value: <>{c.email.split("@")[0]}@<wbr />{c.email.split("@")[1]}</>, href: mailLink() },
    { icon: IconPhone, label: "Phone", value: c.phoneDisplay, href: telLink },
    { icon: IconWhatsApp, label: "WhatsApp", value: "Chat with the team", href: whatsappLink(), external: true },
    { icon: IconPin, label: "Based in", value: c.location },
  ];

  return (
    <>
      <Seo title={pageSeo.contact.title} description={pageSeo.contact.description} path="/contact/" schema={[breadcrumbSchema(crumbs), contactPage]} />
      <PageHero crumbs={crumbs} short eyebrow="Contact" title={closingCta.title} intro={closingCta.text}
        image="/images/nature/misty-forest-valley" imageAlt="Mist rising over a forested valley" />

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-side">
            <p className="eyebrow">Reach the team</p>
            <h2>Email, call or WhatsApp, or send an enquiry.</h2>
            <ul className="contact-methods">
              {methods.map((m, i) => {
                const Icon = m.icon;
                const inner = <><span className="contact-method__icon"><Icon /></span><span><small>{m.label}</small><strong>{m.value}</strong></span></>;
                return (
                  <Reveal as="li" key={m.label} delay={i * 0.06}>
                    {m.href
                      ? <a className="contact-method" href={m.href} {...(m.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
                      : <div className="contact-method">{inner}</div>}
                  </Reveal>
                );
              })}
            </ul>
          </div>
          <EnquiryForm type={type} preset={preset} showTypeTabs />
        </div>
      </section>
    </>
  );
}
