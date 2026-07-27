import { ProductCard } from "../../components/product-card";
import { products } from "../../lib/catalog";

export default function ShopPage() {
  return (
    <main className="inner-page">
      <section className="page-intro"><p className="eyebrow">The paper shop</p><h1>Những món đồ cho<br /><em>ngày thật dịu dàng</em></h1><p>Khám phá giấy note, sổ tay, thiệp và những bộ quà nhỏ được làm thật chậm.</p></section>
      <div className="shop-toolbar"><div><button className="chip active">Tất cả</button><button className="chip">Giấy note</button><button className="chip">Sổ tay</button><button className="chip">Thiệp</button><button className="chip">Quà tặng</button></div><button className="sort">Sắp xếp: Mới nhất⌄</button></div>
      <section className="section shop-grid"><div className="product-grid three">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div></section>
    </main>
  );
}
