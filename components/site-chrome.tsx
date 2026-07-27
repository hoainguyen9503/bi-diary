"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeSwitcher } from "./theme-provider";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="announcement">Miễn phí giao hàng cho đơn từ 500.000₫ <span>·</span> Mỗi món đồ nhỏ đều được gói bằng tay</div>
      <header className="header">
        <button className="menu-button" aria-label="Mở menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <Link href="/" className="brand" aria-label="Bi Diary – Trang chủ"><span>bi</span><i>diary</i></Link>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <Link href="/shop">Shop</Link>
          <Link href="/lookbook">Lookbook</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/#story">Câu chuyện</Link>
        </nav>
        <div className="header-actions">
          <ThemeSwitcher />
          <Link className="cart" href="/cart">Giỏ hàng <b>2</b></Link>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer id="story">
      <Link href="/" className="brand footer-brand"><span>bi</span><i>diary</i></Link>
      <p>Paper goods for thoughtful days.</p>
      <div><a href="#">Instagram</a><a href="#">TikTok</a><Link href="/journal">Journal</Link><a href="#">Liên hệ</a></div>
      <small>© 2026 Bi Diary · Made slowly in Vietnam</small>
    </footer>
  );
}
