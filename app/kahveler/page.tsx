import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";
import { products } from "@/lib/products";

export const metadata = {
  title: "Kahveler | FOR COFFEE",
  description: "FOR COFFEE Single Origin ve özel harman kahve koleksiyonunu keşfedin."
};

export default function CoffeesPage() {
  return (
    <main className="catalog-page">
      <SiteHeader/>
      <section className="catalog-hero">
        <p className="eyebrow">THE FOR COFFEE COLLECTION</p>
        <h1>Kahve <em>koleksiyonu.</em></h1>
        <p>Tek köken kahveler ve özenle hazırlanan özel harmanlar. Her çekirdeğin kendine özgü hikâyesini keşfedin.</p>
        <div className="catalog-count">{products.length} SEÇKİ · SINGLE ORIGIN & BLENDS</div>
      </section>
      <section className="catalog-content" aria-label="Kahve ürünleri">
        <div className="catalog-toolbar">
          <span>Tüm kahveler</span>
          <span>{products.length} ürün</span>
        </div>
        <div className="catalog-grid">
          {products.map((product, index) => (
            <article className="catalog-card" key={product.slug}>
              <Link className={`catalog-art catalog-art-${(index % 4) + 1}`} href={`/kahveler/${product.slug}`} aria-label={`${product.name} ürün detayları`}>
                <span>FOR COFFEE</span><small>№ {(index + 1).toString().padStart(2, "0")}</small>
              </Link>
              <p className="eyebrow">{product.categoryLabel}</p>
              <h2><Link href={`/kahveler/${product.slug}`}>{product.name}</Link></h2>
              <p className="catalog-origin">{product.origin}</p>
              <Link className="catalog-link" href={`/kahveler/${product.slug}`}>Ürünü incele ↗</Link>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter/>
    </main>
  );
}