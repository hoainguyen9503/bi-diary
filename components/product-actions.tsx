"use client";

import { useEffect, useState } from "react";
import type { CatalogProduct } from "../lib/catalog";

const WISHLIST_KEY = "bi-diary-wishlist";
const CART_KEY = "bi-diary-cart";

function readIds(key: string) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function ProductActions({ product }: { product: CatalogProduct }) {
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setWished(readIds(WISHLIST_KEY).includes(product.id)));
  }, [product.id]);

  function toggleWishlist() {
    const ids = new Set(readIds(WISHLIST_KEY));
    if (ids.has(product.id)) ids.delete(product.id);
    else ids.add(product.id);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify([...ids]));
    setWished(ids.has(product.id));
  }

  function addToCart() {
    if (product.stockQuantity === 0) return;
    const ids = readIds(CART_KEY);
    ids.push(product.id);
    localStorage.setItem(CART_KEY, JSON.stringify(ids));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div className="product-actions">
      <button
        className={wished ? "wishlist active" : "wishlist"}
        type="button"
        aria-label={wished ? `Bỏ ${product.name} khỏi yêu thích` : `Thêm ${product.name} vào yêu thích`}
        aria-pressed={wished}
        onClick={(event) => {
          event.preventDefault();
          toggleWishlist();
        }}
      >
        {wished ? "♥" : "♡"}
      </button>
      <button
        className="quick-add"
        type="button"
        disabled={product.stockQuantity === 0}
        aria-label={product.stockQuantity === 0 ? `${product.name} đã hết hàng` : `Thêm nhanh ${product.name} vào giỏ`}
        onClick={(event) => {
          event.preventDefault();
          addToCart();
        }}
      >
        {added ? "✓" : "＋"}
      </button>
    </div>
  );
}
