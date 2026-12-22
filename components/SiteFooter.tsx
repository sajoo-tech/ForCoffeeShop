import Link from "next/link";
export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-top"><Link className="wordmark" href="/">FOR COFFEE<span>®</span></Link><p>Specialty coffee. Thoughtfully crafted.</p></div>
    <div className="footer-links"><Link href="/kahveler">Kahveler</Link><Link href="/kahve-akademisi">Kahve Akademisi</Link><Link href="/kahve-rehberi">Kahve Rehberi</Link><Link href="/hakkimizda">Hakkımızda</Link><Link href="/iletisim">İletişim</Link></div>
    <small>© {new Date().getFullYear()} FOR COFFEE. Tüm hakları saklıdır.</small>
  </footer>;
}