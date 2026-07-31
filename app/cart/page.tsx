import Link from "next/link";
import { ProductArtwork } from "../../components/product-card";
import { formatPrice, products } from "../../lib/catalog";

export default function CartPage() {
  return (
    <main className="inner-page cart-page">
      <section className="page-intro compact"><p className="eyebrow">Your selection</p><h1>Giỏ hàng</h1></section>
      <div className="cart-layout">
        <section className="cart-items">
          {products.slice(0, 2).map((product) => <article key={product.slug}><ProductArtwork product={product} /><div><small>{product.category.name}</small><h2>{product.name}</h2><p>{formatPrice(product.price)}</p><span className="quantity"><button>−</button><b>1</b><button>＋</button></span></div><button className="remove">Xóa</button></article>)}
        </section>
        <aside className="order-summary"><p className="eyebrow">Tóm tắt đơn hàng</p><div><span>Tạm tính</span><b>180.000₫</b></div><div><span>Phí giao hàng</span><span>Tính ở bước tiếp theo</span></div><hr /><div className="total"><span>Tổng cộng</span><b>180.000₫</b></div><button className="button primary">Tiến hành đặt hàng</button><Link href="/shop">← Tiếp tục mua sắm</Link></aside>
      </div>
    </main>
  );
}
