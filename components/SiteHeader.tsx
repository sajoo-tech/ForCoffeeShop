"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/kahveler", label: "Kahveler" },
  { href: "/kahve-akademisi", label: "Kahve Akademisi" },
  { href: "/kahve-rehberi", label: "Kahve Rehberi" },
  { href: "/blog", label: "Blog" },
  { href: "/hakkimizda", label: "Hikâyemiz" },
  { href: "/sikca-sorulan-sorular", label: "SSS" },
  { href: "/iletisim", label: "İletişim" }
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link className="wordmark" href="/">FOR COFFEE<span>®</span></Link>
    <nav className="desktop-nav" aria-label="Ana menü">{links.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    <Link className="header-action" href="/kahveler">Koleksiyonu keşfet <span>↗</span></Link>
    <button className="mobile-menu-toggle" type="button" aria-expanded={open} aria-label={open ? "Menüyü kapat" : "Menüyü aç"} onClick={() => setOpen(!open)}><span></span><span></span></button>
    {open && <nav className="mobile-menu" aria-label="Mobil menü">{links.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<span>↗</span></Link>)}</nav>}
  </header>;
}