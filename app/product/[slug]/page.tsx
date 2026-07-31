import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArtwork, ProductCard } from "../../../components/product-card";
import { formatPrice } from "../../../lib/catalog";
import { getCatalogProducts, getProductBySlug } from "../../../lib/products";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const { products } = await getCatalogProducts();
  const relatedProducts = products
    .filter((item) => item.slug !== product.slug && item.category.slug === product.category.slug)
    .slice(0, 4);
  const recommendations = relatedProducts.length >= 2
    ? relatedProducts
    : products.filter((item) => item.slug !== product.slug).slice(0, 4);

  return (
    <main className="inner-page">
      <div className="breadcrumbs"><Link href="/shop">Shop</Link><span>/</span><span>{product.name}</span></div>
      <section className="product-detail">
        <ProductArtwork product={product} large />
        <div className="product-summary">
          <p className="eyebrow">{product.category.name}</p><h1>{product.name}</h1><p className="detail-mark">{product.mark}</p>
          <div className="detail-price"><strong>{formatPrice(product.price)}</strong>{product.compareAtPrice && <del>{formatPrice(product.compareAtPrice)}</del>}</div>
          <p className="detail-copy">Một món đồ giấy nhỏ, được thiết kế để ở bên bạn trong những buổi sáng chậm rãi và những ý tưởng bất chợt.</p>
          <label>Số lượng <span className="quantity"><button>−</button><b>1</b><button>＋</button></span></label>
          <button className="button primary add-cart">Thêm vào giỏ hàng</button>
          <div className="detail-notes"><p><b>Chất liệu</b><span>Giấy mỹ thuật cao cấp</span></p><p><b>Đóng gói</b><span>Gói thủ công, hạn chế nhựa</span></p><p><b>Giao hàng</b><span>2–4 ngày làm việc</span></p></div>
        </div>
      </section>
      <section className="section"><div className="section-heading"><div><p className="eyebrow">You may also like</p><h2>Cùng bộ sưu tập</h2></div></div><div className="product-grid">{recommendations.map((item) => <ProductCard key={item.slug} product={item} />)}</div></section>
    </main>
  );
}
