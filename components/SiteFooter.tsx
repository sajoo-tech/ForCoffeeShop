import Link from "next/link";

const groups = [
  { title: "Alışveriş", links: [{ href: "/kahveler", label: "Tüm Kahveler" }] },
  { title: "Keşfet", links: [{ href: "/kahve-akademisi", label: "Kahve Akademisi" }, { href: "/kahve-rehberi", label: "Kahve Rehberi" }, { href: "/blog", label: "Blog" }] },
  { title: "FOR COFFEE", links: [{ href: "/hakkimizda", label: "Hikâyemiz" }, { href: "/iletisim", label: "İletişim" }] },
  { title: "Destek", links: [{ href: "/sikca-sorulan-sorular", label: "Sıkça Sorulan Sorular" }] }
];

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-top">
      <Link className="wordmark" href="/">FOR COFFEE<span>®</span></Link>
      <p>İyi kahve, iyi düşünülmüş ayrıntılarda başlar.</p>
    </div>
    <nav className="footer-links" aria-label="Alt menü">
      {groups.flatMap(group => group.links.map(item => <Link key={item.href} href={item.href} aria-label={group.title + ": " + item.label}>{item.label}</Link>))}
    </nav>
    <small>© {new Date().getFullYear()} FOR COFFEE · GRADE ONE QUALITY. Tüm hakları saklıdır.</small>
  </footer>;
}
