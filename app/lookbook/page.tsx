import Link from "next/link";

export default function LookbookPage() {
  return (
    <main className="inner-page">
      <section className="page-intro centered"><p className="eyebrow">Lookbook · Volume 01</p><h1>A Sunday<br /><em>without hurry</em></h1><p>Một buổi sáng không lịch hẹn, ánh nắng nằm trên bàn và vài trang giấy mới.</p></section>
      <section className="editorial-grid">
        <div className="editorial-tile tall"><div className="visual-book feature"><small>BI DIARY</small><b>A QUIET<br />DAY</b><i>volume one</i></div><span>01 · Quiet morning</span></div>
        <div className="editorial-copy"><p>“Viết xuống không phải để nhớ mọi điều, mà để những điều quan trọng có một nơi ở lại.”</p></div>
        <div className="editorial-tile note"><div className="visual-notes"><b>little<br />notes</b><i>for today</i></div><span>02 · Small reminders</span></div>
        <div className="editorial-tile card"><div className="visual-card"><span>for you</span><b>♡</b><i>always</i></div><span>03 · Words for someone dear</span></div>
      </section>
      <section className="lookbook-shop"><p className="eyebrow">Shop this look</p><h2>Những món đồ trong bộ ảnh</h2><Link className="button primary" href="/shop">Mua bộ sưu tập</Link></section>
    </main>
  );
}
