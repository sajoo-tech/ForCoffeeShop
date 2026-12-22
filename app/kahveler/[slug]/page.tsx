import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProductBuyBox from "@/components/ProductBuyBox";
import ProductGallery from "@/components/ProductGallery";
import Link from "next/link";
import {notFound} from "next/navigation";
import {products} from "@/lib/products";
export function generateStaticParams(){return products.filter(p=>p.status==="active").map(product=>({slug:product.slug}));}
export default async function CoffeeDetailPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(item=>item.slug===slug&&item.status==="active");if(!product)notFound();return <main className="detail-page"><SiteHeader/><div className="detail-breadcrumb"><Link href="/">Ana sayfa</Link> / <Link href="/kahveler">Mağaza</Link> / {product.name}</div><section className="detail-layout"><ProductGallery images={product.images} name={product.name}/><div className="detail-copy"><p className="eyebrow">{product.categoryLabel}</p><h1>{product.name}</h1><p className="detail-origin">{product.origin}</p><p>{product.description}</p><ProductBuyBox product={product}/></div></section><section className="detail-after"><p className="eyebrow">FROM ORIGIN TO CUP</p><h2>Her fincanda<br/><em>özenli bir seçim.</em></h2><p>Kahvenizin kaynağı, kavurma yaklaşımı ve demleme tercihiniz bir araya gelerek size özel bir fincan deneyimi oluşturur.</p><Link href="/kahveler" className="text-link">Diğer ürünleri keşfet ↗</Link></section><SiteFooter/></main>}