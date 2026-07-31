export default function ShopLoading() {
  return (
    <main className="inner-page" aria-busy="true" aria-label="Đang tải cửa hàng">
      <section className="page-intro compact">
        <p className="eyebrow">The paper shop</p>
        <h1>Đang mở những<br /><em>trang giấy mới</em></h1>
      </section>
      <section className="section shop-grid">
        <div className="product-grid three">
          {Array.from({ length: 6 }, (_, index) => (
            <div className="product-skeleton" key={index}>
              <div />
              <span />
              <small />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
