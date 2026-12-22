"use client";
import { useEffect, useState } from "react";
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
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return <header className="site-header">
    <button className="mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-site-menu" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} onClick={() => setOpen(value => !value)}><span></span><span></span></button>
    <Link className="wordmark" href="/" aria-label="FOR COFFEE ana sayfa">FOR COFFEE<span>®</span></Link>
    <nav className="desktop-nav" aria-label="Ana menü">{links.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    <div className="header-actions"><Link className="header-cart" href="/sepet" aria-label="Sepetim">Sepet <span>↗</span></Link><Link className="header-action" href="/kahveler">Koleksiyonu keşfet <span>↗</span></Link></div>
    {open && <nav id="mobile-site-menu" className="mobile-menu" aria-label="Mobil menü">{links.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<span>↗</span></Link>)}</nav>}
  </header>;
}
