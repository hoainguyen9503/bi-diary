export type ProductTone = "butter" | "sage" | "clay" | "rose" | "cream" | "blue";

export type CatalogProduct = {
  id: string;
  slug: string;
  name: string;
  category: { name: string; slug: string };
  price: number;
  compareAtPrice: number | null;
  stockQuantity: number;
  isNew: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  tone: ProductTone;
  mark: string;
  shortDescription: string;
  imageUrl: string | null;
  imageAlt: string;
};

type FallbackProduct = Omit<CatalogProduct, "id" | "imageUrl" | "imageAlt">;

const fallbackProducts: FallbackProduct[] = [
  { slug: "morning-notes", name: "Morning Notes", category: { name: "Giấy note", slug: "giay-note" }, price: 45000, compareAtPrice: null, stockQuantity: 40, isNew: true, isFeatured: true, isBestSeller: true, tone: "butter", mark: "small things, softly kept", shortDescription: "Giấy note cho những ý tưởng đầu ngày." },
  { slug: "a-quiet-day", name: "A Quiet Day", category: { name: "Sổ tay", slug: "so-tay" }, price: 135000, compareAtPrice: 150000, stockQuantity: 18, isNew: true, isFeatured: true, isBestSeller: true, tone: "sage", mark: "notes & gentle plans", shortDescription: "Sổ tay bìa vải cho ngày thật chậm." },
  { slug: "little-wishes", name: "Little Wishes", category: { name: "Thiệp", slug: "thiep" }, price: 55000, compareAtPrice: null, stockQuantity: 24, isNew: true, isFeatured: true, isBestSeller: false, tone: "clay", mark: "made for someone dear", shortDescription: "Thiệp handmade cho người thương mến." },
  { slug: "garden-letters", name: "Garden Letters", category: { name: "Thiệp", slug: "thiep" }, price: 79000, compareAtPrice: 89000, stockQuantity: 15, isNew: false, isFeatured: false, isBestSeller: true, tone: "rose", mark: "from here, with love", shortDescription: "Bộ postcard lấy cảm hứng từ khu vườn." },
  { slug: "tiny-bloom", name: "Tiny Bloom", category: { name: "Phụ kiện", slug: "phu-kien" }, price: 29000, compareAtPrice: null, stockQuantity: 50, isNew: false, isFeatured: false, isBestSeller: false, tone: "cream", mark: "a little pause between pages", shortDescription: "Một khoảng nghỉ nhỏ giữa những trang sách." },
  { slug: "daydream-kit", name: "Daydream Kit", category: { name: "Quà tặng", slug: "qua-tang" }, price: 189000, compareAtPrice: 215000, stockQuantity: 12, isNew: true, isFeatured: true, isBestSeller: true, tone: "blue", mark: "everything for a quiet afternoon", shortDescription: "Mọi thứ cho một buổi chiều thật dịu." },
  { slug: "soft-plans", name: "Soft Plans", category: { name: "Sổ tay", slug: "so-tay" }, price: 98000, compareAtPrice: null, stockQuantity: 22, isNew: true, isFeatured: false, isBestSeller: false, tone: "cream", mark: "plans with room to breathe", shortDescription: "Một tuần mới, được viết thật nhẹ nhàng." },
  { slug: "dear-you", name: "Dear You", category: { name: "Thiệp", slug: "thiep" }, price: 69000, compareAtPrice: null, stockQuantity: 30, isNew: false, isFeatured: true, isBestSeller: false, tone: "rose", mark: "some words are worth keeping", shortDescription: "Giấy viết thư cho một lời nhắn thật riêng." },
  { slug: "small-reminder", name: "Small Reminder", category: { name: "Giấy note", slug: "giay-note" }, price: 39000, compareAtPrice: 45000, stockQuantity: 35, isNew: false, isFeatured: false, isBestSeller: true, tone: "sage", mark: "keep this close", shortDescription: "Bốn mẫu note cho những điều cần nhớ." },
  { slug: "a-little-thank-you", name: "A Little Thank You", category: { name: "Thiệp", slug: "thiep" }, price: 49000, compareAtPrice: null, stockQuantity: 0, isNew: false, isFeatured: false, isBestSeller: false, tone: "clay", mark: "thank you, always", shortDescription: "Một lời cảm ơn nhỏ được viết bằng tay." },
  { slug: "sunday-pages", name: "Sunday Pages", category: { name: "Sổ tay", slug: "so-tay" }, price: 149000, compareAtPrice: 165000, stockQuantity: 10, isNew: false, isFeatured: true, isBestSeller: false, tone: "butter", mark: "a place for slow memories", shortDescription: "Sổ scrapbook cho những ngày muốn giữ lại." },
  { slug: "warmly-wrapped", name: "Warmly Wrapped", category: { name: "Quà tặng", slug: "qua-tang" }, price: 249000, compareAtPrice: 279000, stockQuantity: 8, isNew: false, isFeatured: true, isBestSeller: true, tone: "sage", mark: "chosen slowly, given warmly", shortDescription: "Một hộp quà nhỏ đã sẵn sàng để trao." },
];

export const products: CatalogProduct[] = fallbackProducts.map((product, index) => ({
  ...product,
  id: `fallback-${index + 1}`,
  imageUrl: null,
  imageAlt: product.name,
}));

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
