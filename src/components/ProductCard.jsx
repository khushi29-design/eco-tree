/**
 * ProductCard.jsx + ProductImage — product tile.
 * Until a real product photo is added (`image` in src/data/products.js), a designed art tile in the
 * category's colour is shown instead, so no product is ever represented by an unrelated photo.
 */
import Link from "next/link";
import { getCategory } from "@/data/products";
import { IconSprout, IconBook, IconLeaf, IconBinoculars, IconArrow } from "./Icons";
import { asset } from "@/utils/asset";

const ART = { everyday: IconSprout, educational: IconBook, kits: IconLeaf, field: IconBinoculars };

export function ProductImage({ product, eager = false }) {
  if (product.image) {
    return (
      <div className="product-img">
        <img src={asset(product.image)} alt={product.imageAlt || product.name} loading={eager ? "eager" : "lazy"} width="800" height="800" />
      </div>
    );
  }
  const Icon = ART[product.category] || IconSprout;
  return (
    <div className={`product-img product-art product-art--${product.category}`} role="img" aria-label={`${product.name}: product photo to be added`}>
      <Icon />
      <span className="product-art__name" aria-hidden="true">{product.name}</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  return (
    <Link className="product-card" href={`/products/${product.slug}/`}>
      <ProductImage product={product} />
      <div className="product-card__body">
        <span className="product-card__cat">{getCategory(product.category)?.name}</span>
        <h3>{product.name}</h3>
        <p>{product.summary}</p>
        <span className="product-card__more">View &amp; enquire <IconArrow width="15" height="15" /></span>
      </div>
    </Link>
  );
}
