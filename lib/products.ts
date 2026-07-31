import "server-only";

import { createClient } from "@supabase/supabase-js";
import { products as fallbackProducts, type CatalogProduct, type ProductTone } from "./catalog";

type ProductRow = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compare_at_price: number | null;
  stock_quantity: number;
  is_new: boolean;
  is_featured: boolean;
  is_best_seller: boolean;
  tone: ProductTone;
  mark: string | null;
  short_description: string | null;
  categories: { name: string; slug: string } | null;
  product_images: Array<{ storage_path: string; alt_text: string; sort_order: number }>;
};

export type CatalogResult = {
  products: CatalogProduct[];
  source: "supabase" | "fallback";
};

function getPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return { client: createClient(url, key), url };
}

function getPublicImageUrl(url: string, storagePath: string) {
  if (/^https?:\/\//.test(storagePath)) return storagePath;
  const normalizedPath = storagePath.replace(/^\/+/, "");
  return `${url}/storage/v1/object/public/products/${normalizedPath}`;
}

export async function getCatalogProducts(): Promise<CatalogResult> {
  const connection = getPublicClient();
  if (!connection) return { products: fallbackProducts, source: "fallback" };

  const { data, error } = await connection.client
    .from("products")
    .select(`
      id, slug, name, price, compare_at_price, stock_quantity,
      is_new, is_featured, is_best_seller, tone, mark, short_description,
      categories(name, slug),
      product_images(storage_path, alt_text, sort_order)
    `)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .order("sort_order", { referencedTable: "product_images", ascending: true });

  if (error) throw new Error(`Không thể tải catalogue: ${error.message}`);

  const mapped = (data as unknown as ProductRow[]).map((product) => {
    const primaryImage = product.product_images?.[0];
    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.categories ?? { name: "Paper goods", slug: "paper-goods" },
      price: product.price,
      compareAtPrice: product.compare_at_price,
      stockQuantity: product.stock_quantity,
      isNew: product.is_new,
      isFeatured: product.is_featured,
      isBestSeller: product.is_best_seller,
      tone: product.tone,
      mark: product.mark ?? "made slowly, kept closely",
      shortDescription: product.short_description ?? "",
      imageUrl: primaryImage ? getPublicImageUrl(connection.url, primaryImage.storage_path) : null,
      imageAlt: primaryImage?.alt_text || product.name,
    } satisfies CatalogProduct;
  });

  return { products: mapped, source: "supabase" };
}

export async function getProductBySlug(slug: string) {
  const catalog = await getCatalogProducts();
  return catalog.products.find((product) => product.slug === slug) ?? null;
}
