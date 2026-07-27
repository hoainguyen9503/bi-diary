"use client";

import { useState } from "react";
import { ThemeSwitcher } from "./theme-provider";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="announcement">Miễn phí giao hàng cho đơn từ 500.000₫ <span>·</span> Mỗi món đồ nhỏ đều được gói bằng tay</div>
      <header className="header">
        <button className="menu-button" aria-label="Mở menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <a href="/" className="brand" aria-label="Bi Diary – Trang chủ"><span>bi</span><i>diary</i></a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="/shop">Shop</a>
          <a href="/lookbook">Lookbook</a>
          <a href="/journal">Journal</a>
          <a href="/#story">Câu chuyện</a>
        </nav>
        <div className="header-actions">
          <ThemeSwitcher />
          <a className="cart" href="/cart">Giỏ hàng <b>2</b></a>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer id="story">
      <a href="/" className="brand footer-brand"><span>bi</span><i>diary</i></a>
      <p>Paper goods for thoughtful days.</p>
      <div><a href="#">Instagram</a><a href="#">TikTok</a><a href="/journal">Journal</a><a href="#">Liên hệ</a></div>
      <small>© 2026 Bi Diary · Made slowly in Vietnam</small>
    </footer>
  );
}
