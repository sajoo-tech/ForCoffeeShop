import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CoffeeCatalog from "@/components/CoffeeCatalog";
import {activeProducts} from "@/lib/products";
export const metadata={title:"Kahveler | FOR COFFEE",description:"FOR COFFEE Single Origin ve özel harman kahve koleksiyonunu keşfedin."};
export default function CoffeesPage(){return <main className="catalog-page"><SiteHeader/><section className="catalog-hero"><p className="eyebrow">THE FOR COFFEE COLLECTION</p><h1>Kahve <em>koleksiyonu.</em></h1><p>Tek köken kahveler ve özenle hazırlanan özel harmanlar. Her çekirdeğin kendine özgü hikâyesini keşfedin.</p><div className="catalog-count">{activeProducts.length} AKTİF ÜRÜN · KAHVE & EKİPMAN</div></section><section className="catalog-content" aria-label="Kahve ürünleri"><CoffeeCatalog products={activeProducts}/></section><SiteFooter/></main>}