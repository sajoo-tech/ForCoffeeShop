import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CartView from "@/components/CartView";
export const metadata={title:"Sepetim | FOR COFFEE",robots:{index:false,follow:false}};
export default function CartPage(){return <main className="content-page"><SiteHeader/><section className="cart-hero"><p className="eyebrow">YOUR SELECTION</p><h1>Seçiminiz,<br/><em>sepetinizde.</em></h1></section><CartView/><SiteFooter/></main>}