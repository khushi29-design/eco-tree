/** Product detail page — one template for every product in src/data/products.js. */
import { useState } from "react";
import Link from "next/link";
import Seo from "@/components/Seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import EnquiryForm from "@/components/EnquiryForm";
import ProductCard, { ProductImage } from "@/components/ProductCard";
import { IconArrow, IconWhatsApp } from "@/components/Icons";
import { products, getProduct, getCategory } from "@/data/products";
import { breadcrumbSchema, productSchema } from "@/utils/schema";
import { whatsappLink } from "@/utils/links";
import { asset } from "@/utils/asset";

export default function ProductPage({ slug }) {
  const p = getProduct(slug);
  const cat = getCategory(p.category);
  const [shot, setShot] = useState(0);
  const path = `/products/${p.slug}/`;
  const crumbs = [{ label: "Home", href: "/" }, { label: "Products", href: "/products/" }, { label: cat.name, href: `/products/?category=${cat.id}` }, { label: p.name, href: path }];
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  const images = [p.image, ...(p.gallery || [])].filter(Boolean);

  return (
    <>
      <Seo title={`${p.name} | ${cat.name} | EcoTree Logics`} description={`${p.summary} Enquire with EcoTree Logics, Maharashtra.`.slice(0, 158)} path={path}
        image={p.image || undefined} schema={[breadcrumbSchema(crumbs), productSchema(p, cat.name)]} />

      <section className="section product-detail">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <div className="split split--top">
            <div>
              {images.length ? (
                <div className="product-img product-img--lg"><img src={asset(images[shot])} alt={`${p.name}, image ${shot + 1}`} /></div>
              ) : <div className="product-img--lg"><ProductImage product={p} eager /></div>}
              {images.length > 1 && (
                <div className="thumbs">
                  {images.map((src, i) => (
                    <button key={src} onClick={() => setShot(i)} aria-label={`Show image ${i + 1}`} aria-pressed={shot === i}>
                      <img src={asset(src)} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div>
              <p className="eyebrow">{cat.name}</p>
              <h1 className="product-detail__title">{p.name}</h1>
              <p className="lead">{p.summary}</p>
              {p.uses.length > 0 && (
                <>
                  <h2 className="product-detail__sub">Useful for</h2>
                  <ul className="pill-list">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
                </>
              )}
              {p.specs.length > 0 && (
                <>
                  <h2 className="product-detail__sub">Specifications</h2>
                  <table className="spec-table"><tbody>{p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
                  {p.specsNote && <p className="note" style={{ marginTop: 10 }}>{p.specsNote}</p>}
                </>
              )}
              <div className="btn-row" style={{ marginTop: 32 }}>
                <a className="btn btn--dark" href="#enquire">Enquire about this product <span className="arrow"><IconArrow /></span></a>
                <a className="btn btn--whatsapp" href={whatsappLink(`Hello EcoTree Logics, I would like a quote for: ${p.name}.`)} target="_blank" rel="noopener noreferrer"><IconWhatsApp width="18" height="18" /> WhatsApp</a>
              </div>
              <p className="note" style={{ marginTop: 14 }}>Price, availability and customisation are shared on enquiry.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--stone" id="enquire">
        <div className="container split split--top">
          <div className="enquire-intro">
            <p className="eyebrow">Product enquiry</p>
            <h2>Ask about {p.name.toLowerCase()}.</h2>
            <p className="lead">Tell us the quantity, delivery location and any customisation you need.</p>
          </div>
          <EnquiryForm type="product" preset={p.name} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head section-head--row">
              <div><h2>More in {cat.name}</h2></div>
              <Link className="text-link" href="/products/">Full catalogue <span className="arrow"><IconArrow /></span></Link>
            </div>
            <div className="product-grid">{related.map((r) => <ProductCard key={r.slug} product={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}

export function getStaticPaths() {
  return { paths: products.map((p) => ({ params: { slug: p.slug } })), fallback: false };
}
export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
