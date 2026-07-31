import Link from "next/link";
import { ProductCard } from "../components/product-card";
import { getCatalogProducts } from "../lib/products";

export default async function Home() {
  const { products } = await getCatalogProducts();
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Stationery for slow moments</p>
          <h1>Những điều nhỏ bé,<em> được lưu lại thật lâu.</em></h1>
          <p className="hero-description">Giấy note, sổ tay và thiệp được làm để nâng niu những ý tưởng, lời nhắn và khoảnh khắc bình thường nhất.</p>
          <div className="hero-buttons">
            <Link className="button primary" href="/shop">Khám phá bộ sưu tập</Link>
            <Link className="text-link" href="/lookbook">Xem lookbook <span>↗</span></Link>
          </div>
        </div>
        <div className="hero-art" aria-label="Bộ stationery Bi Diary">
          <div className="sun-shape" /><div className="paper-shadow" />
          <div className="notebook"><span className="tiny-label">BI DIARY · Nº 01</span><strong>everyday<br />thoughts</strong><small>a notebook for<br />quiet little things</small></div>
          <div className="postcard"><span>you make ordinary<br />days feel special.</span><i>with love,</i></div>
          <div className="note-stack"><span>today</span><p>make room<br />for something<br />beautiful</p></div>
          <div className="tape tape-one" /><div className="tape tape-two" /><div className="pressed-flower">✣</div>
          <p className="art-caption">made slowly · kept closely</p>
        </div>
      </section>

      <section className="section products-section">
        <div className="section-heading">
          <div><p className="eyebrow">Những món đồ mới</p><h2>Made for your everyday</h2></div>
          <Link className="text-link" href="/shop">Xem tất cả <span>↗</span></Link>
        </div>
        <div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard product={product} key={product.slug} />)}</div>
      </section>

      <section className="lookbook">
        <div className="lookbook-art">
          <div className="desk-card card-one">to-do<br /><span>01 / write a letter</span><br /><span>02 / drink tea slowly</span></div>
          <div className="desk-card card-two"><b>Sunday</b><br />is for<br /><i>soft things</i></div>
          <div className="pencil" /><div className="paperclip">⌁</div>
        </div>
        <div className="lookbook-copy">
          <p className="eyebrow">Lookbook · 01</p><h2>A Sunday<br /><em>without hurry</em></h2>
          <p>Một buổi sáng không lịch hẹn, một trang giấy mới và vài điều muốn viết cho riêng mình.</p>
          <Link className="button outline" href="/lookbook">Khám phá lookbook</Link>
        </div>
      </section>

      <section className="journal section">
        <p className="eyebrow">From the journal</p>
        <div className="journal-title"><h2>Stories worth keeping</h2><p>Ý tưởng nhỏ để viết, tặng và sống chậm hơn mỗi ngày.</p></div>
        <div className="article-row">
          <Link href="/journal"><article><span>01</span><div><small>Journaling · 6 phút đọc</small><h3>5 cách bắt đầu một trang nhật ký khi bạn chưa biết viết gì</h3></div><b>↗</b></article></Link>
          <Link href="/journal"><article><span>02</span><div><small>Gift guide · 4 phút đọc</small><h3>Một tấm thiệp viết tay vẫn luôn là món quà rất riêng</h3></div><b>↗</b></article></Link>
        </div>
      </section>
    </main>
  );
}
