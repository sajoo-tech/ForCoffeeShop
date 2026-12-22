import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function CoffeeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <main className="detail-page">
      <SiteHeader/>
      <div className="detail-breadcrumb"><Link href="/">Ana sayfa</Link> / <Link href="/kahveler">Kahveler</Link> / {product.name}</div>
      <section className="detail-layout">
        <div className="detail-art"><span>FOR COFFEE</span><small>SINGLE ORIGIN · ROASTERY</small></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.categoryLabel}</p>
          <h1>{product.name}</h1>
          <p className="detail-origin">{product.origin}</p>
          <p>{product.description}</p>
          <div className="detail-notice">Ürün gramajı, öğütüm seçenekleri, kavrum bilgisi ve güncel fiyat bilgileri ürün yönetim sistemi bağlandığında burada gösterilecektir.</div>
          <Link className="button button-dark" href="/kahveler">Diğer kahveleri keşfet ↗</Link>
        </div>
      </section>
      <SiteFooter/>
    </main>
  );
}