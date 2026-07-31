import Image from "next/image";
import Link from "next/link";
import { formatPrice, type CatalogProduct } from "../lib/catalog";
import { ProductActions } from "./product-actions";

export function ProductArtwork({ product, large = false }: { product: CatalogProduct; large?: boolean }) {
  const classes = `product-visual ${product.tone} ${large ? "large" : ""}`;
  return (
    <div className={classes}>
      {product.imageUrl ? (
        <Image
          className="product-image"
          src={product.imageUrl}
          alt={product.imageAlt}
          fill
          priority={large}
          sizes={large ? "(max-width: 960px) 100vw, 58vw" : "(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw"}
        />
      ) : (
        <div className="catalog-art">
          <small>BI DIARY · PAPER GOODS</small>
          <strong>{product.name}</strong>
          <i>{product.mark}</i>
        </div>
      )}
    </div>
  );
}

export function ProductCard({ product }: { product: CatalogProduct }) {
  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : null;

  return (
    <article className="product-card">
      <div className="product-visual-shell">
        <Link href={`/product/${product.slug}`} aria-label={`Xem ${product.name}`}>
          <ProductArtwork product={product} />
        </Link>
        <ProductActions product={product} />
      </div>
      <div className="product-badges" aria-label="Trạng thái sản phẩm">
        {product.isNew && <span>Mới</span>}
        {product.isBestSeller && <span>Yêu thích</span>}
        {discount && <span>−{discount}%</span>}
        {product.stockQuantity === 0 && <span>Hết hàng</span>}
      </div>
      <div className="product-info">
        <div>
          <p>{product.category.name}</p>
          <h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
        </div>
        <div className="product-price">
          <strong>{formatPrice(product.price)}</strong>
          {product.compareAtPrice && <del>{formatPrice(product.compareAtPrice)}</del>}
        </div>
      </div>
      <small className="product-mark">{product.mark}</small>
    </article>
  );
}
