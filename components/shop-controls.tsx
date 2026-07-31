import Link from "next/link";

type CategoryOption = { name: string; slug: string };

export function ShopControls({
  categories,
  activeCategory,
  activeSort,
}: {
  categories: CategoryOption[];
  activeCategory: string;
  activeSort: string;
}) {
  const categoryHref = (category: string) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (activeSort !== "newest") params.set("sort", activeSort);
    const query = params.toString();
    return query ? `/shop?${query}` : "/shop";
  };

  return (
    <div className="shop-toolbar">
      <nav className="shop-categories" aria-label="Lọc theo danh mục">
        <Link className={!activeCategory ? "chip active" : "chip"} href={categoryHref("")}>Tất cả</Link>
        {categories.map((category) => (
          <Link
            className={activeCategory === category.slug ? "chip active" : "chip"}
            href={categoryHref(category.slug)}
            key={category.slug}
          >
            {category.name}
          </Link>
        ))}
      </nav>
      <form className="sort-form" action="/shop">
        {activeCategory && <input type="hidden" name="category" value={activeCategory} />}
        <label htmlFor="shop-sort">Sắp xếp</label>
        <select id="shop-sort" name="sort" defaultValue={activeSort}>
          <option value="newest">Mới nhất</option>
          <option value="price-asc">Giá tăng dần</option>
          <option value="price-desc">Giá giảm dần</option>
          <option value="featured">Nổi bật</option>
        </select>
        <button type="submit">Áp dụng</button>
      </form>
    </div>
  );
}
