/**
 * Products & Eco Catalogue — category filters + search. Enquiry catalogue (no prices, no checkout).
 * The selected category is kept in the address (?category=field) so filtered views can be shared.
 */
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { IconSearch } from "@/components/Icons";
import CtaBand from "@/sections/CtaBand";
import { products, categories } from "@/data/products";
import { pageSeo, SITE_URL } from "@/data/seo";
import { breadcrumbSchema } from "@/utils/schema";
import { whatsappLink } from "@/utils/links";

const crumbs = [{ label: "Home", href: "/" }, { label: "Products", href: "/products/" }];

const itemList = {
  "@context": "https://schema.org", "@type": "ItemList", name: "EcoTree Logics Products & Eco Catalogue",
  itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/products/${p.slug}/`, name: p.name })),
};

export default function Products() {
  const router = useRouter();
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!router.isReady) return;
    const c = router.query.category;
    setCat(c && categories.some((x) => x.id === c) ? c : "all");
  }, [router.isReady, router.query.category]);

  const choose = (id) => {
    setCat(id);
    router.replace({ pathname: "/products/", query: id === "all" ? {} : { category: id } }, undefined, { shallow: true, scroll: false });
  };

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter((p) =>
      (cat === "all" || p.category === cat) &&
      (!term || `${p.name} ${p.summary} ${p.uses.join(" ")}`.toLowerCase().includes(term))
    );
  }, [cat, q]);

  const current = categories.find((c) => c.id === cat);

  return (
    <>
      <Seo title={pageSeo.products.title} description={pageSeo.products.description} path="/products/" schema={[breadcrumbSchema(crumbs), itemList]} />
      <PageHero crumbs={crumbs} short eyebrow="Products & eco catalogue" title="Small swaps that carry a big message."
        intro="Everyday eco products, educational material, corporate kits and field equipment, at one stop. Choose an item and enquire."
        image="/images/nature/native-seedlings-nursery-pots" imageAlt="Young seedlings growing in nursery pots" />

      <section className="section">
        <div className="container">
          <div className="catalogue-tools">
            <div className="filter-bar" role="group" aria-label="Filter by category">
              <button aria-pressed={cat === "all"} onClick={() => choose("all")}>All <span>{products.length}</span></button>
              {categories.map((c) => (
                <button key={c.id} aria-pressed={cat === c.id} onClick={() => choose(c.id)}>
                  {c.name} <span>{products.filter((p) => p.category === c.id).length}</span>
                </button>
              ))}
            </div>
            <div className="search-box">
              <IconSearch />
              <label htmlFor="product-search" className="sr-only">Search products</label>
              <input id="product-search" type="search" placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
          </div>

          {current && <p className="lead catalogue-intro" key={current.id}>{current.text}</p>}

          <p className="sr-only" aria-live="polite">{list.length} products shown</p>
          {list.length ? (
            <div className="product-grid">
              {list.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <p>No products match “{q}”.</p>
              <a className="btn btn--whatsapp" href={whatsappLink(`Hello EcoTree Logics, do you supply ${q}?`)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>
            </div>
          )}
          <p className="note" style={{ marginTop: 36 }}>This is an enquiry catalogue. Prices, availability and specifications are shared on enquiry. Product photographs are being added.</p>
        </div>
      </section>
      <CtaBand title="Need a custom kit?" text="Tell us the occasion, quantity and date. We will put together eco products, educational material and learning-and-play items to suit." href="/contact/?type=product" label="Send a product enquiry" />
    </>
  );
}
