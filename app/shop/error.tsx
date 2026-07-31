"use client";

export default function ShopError({ reset }: { reset: () => void }) {
  return (
    <main className="inner-page">
      <section className="catalog-error">
        <p className="eyebrow">Có một chút gián đoạn</p>
        <h1>Catalogue chưa thể mở lúc này.</h1>
        <p>Vui lòng thử lại. Nếu lỗi tiếp tục xảy ra, hãy kiểm tra cấu hình Supabase và migration catalogue.</p>
        <button className="button primary" type="button" onClick={reset}>Thử lại</button>
      </section>
    </main>
  );
}
