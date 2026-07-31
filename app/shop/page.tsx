import Link from "next/link";
import { ProductCard } from "../../components/product-card";
import { ShopControls } from "../../components/shop-controls";
import type { CatalogProduct } from "../../lib/catalog";
import { getCatalogProducts } from "../../lib/products";

type ShopSearchParams = Promise<{ category?: string; sort?: string }>;

function sortProducts(products: CatalogProduct[], sort: string) {
  return [...products].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "featured") return Number(b.isFeatured) - Number(a.isFeatured);
    return Number(b.isNew) - Number(a.isNew);
  });
}

export default async function ShopPage({ searchParams }: { searchParams: ShopSearchParams }) {
  const { category = "", sort = "newest" } = await searchParams;
  const catalog = await getCatalogProducts();
  const categories = Array.from(
    new Map(catalog.products.map((product) => [product.category.slug, product.category])).values(),
  );
  const filtered = category
    ? catalog.products.filter((product) => product.category.slug === category)
    : catalog.products;
  const visibleProducts = sortProducts(filtered, sort);

  return (
    <main className="inner-page">
      <section className="page-intro">
        <p className="eyebrow">The paper shop</p>
        <h1>Những món đồ cho<br /><em>ngày thật dịu dàng</em></h1>
        <p>Khám phá giấy note, sổ tay, thiệp và những bộ quà nhỏ được làm thật chậm.</p>
      </section>
      <ShopControls categories={categories} activeCategory={category} activeSort={sort} />
      <section className="section shop-grid">
        <div className="shop-result-heading">
          <p>{visibleProducts.length} sản phẩm</p>
          {catalog.source === "fallback" && <small>Đang hiển thị catalogue mẫu</small>}
        </div>
        {visibleProducts.length ? (
          <div className="product-grid three">
            {visibleProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        ) : (
          <div className="catalog-empty">
            <p className="eyebrow">Không tìm thấy sản phẩm</p>
            <h2>Danh mục này đang được chuẩn bị.</h2>
            <p>Hãy thử một danh mục khác hoặc quay lại xem toàn bộ cửa hàng.</p>
            <Link className="button outline" href="/shop">Xem tất cả sản phẩm</Link>
          </div>
        )}
      </section>
    </main>
  );
}
