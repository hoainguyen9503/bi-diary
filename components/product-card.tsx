import Link from "next/link";
import type { products } from "../lib/catalog";

type Product = (typeof products)[number];

export function ProductArtwork({ product, large = false }: { product: Product; large?: boolean }) {
  const classes = `product-visual ${product.tone} ${large ? "large" : ""}`;
  return (
    <div className={classes}>
      <div className="catalog-art">
        <small>BI DIARY · PAPER GOODS</small>
        <strong>{product.name}</strong>
        <i>{product.mark}</i>
      </div>
      {!large && <span className="quick-add" aria-hidden="true">＋</span>}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} aria-label={`Xem ${product.name}`}><ProductArtwork product={product} /></Link>
      <div className="product-info">
        <div><p>{product.kind}</p><h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3></div>
        <strong>{product.price}</strong>
      </div>
      <small className="product-mark">{product.mark}</small>
    </article>
  );
}
