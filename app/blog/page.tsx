import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
export const metadata = { title: "Kahve Günlüğü | FOR COFFEE" };
const posts = [
 {slug:"kahvenin-kokeni",category:"KAHVE KÜLTÜRÜ",title:"Kahvenin kökenine yolculuk",excerpt:"Kahve bitkisinin yetiştiği coğrafyalar ve fincanımıza uzanan yolculuk."},
 {slug:"dogru-ogutum",category:"DEMLeME REHBERİ",title:"Doğru öğütüm neden önemli?",excerpt:"Öğütüm boyutunun ekstraksiyon ve fincan dengesi üzerindeki etkisi."},
 {slug:"kavurma-profili",category:"KAVURMA",title:"Kavurma profili nasıl okunur?",excerpt:"Isı, zaman ve gelişim aşamalarının kahvenin karakterine etkisi."}
];
export default function BlogPage(){return <main className="content-page"><SiteHeader/><section className="content-hero"><p className="eyebrow">THE FOR COFFEE JOURNAL</p><h1>Kahve üzerine<br/><em>notlar.</em></h1><p>Merakımızı besleyen hikâyeler, rehberler ve kahve kültürüne dair keşifler.</p></section><section className="journal-grid">{posts.map((p,i)=><article key={p.slug}><div className={"journal-art journal-art-"+(i+1)}><span>FOR COFFEE JOURNAL</span><small>№ 0{i+1}</small></div><p className="eyebrow">{p.category}</p><h2>{p.title}</h2><p>{p.excerpt}</p><a className="text-link" href={"/blog/"+p.slug}>Yazıyı oku ↗</a></article>)}</section><SiteFooter/></main>}