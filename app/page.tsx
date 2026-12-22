const coffees = [
  { name: "Guatemala Antigua", notes: "Sütlü çikolata · Badem · Karamel" },
  { name: "Colombia Huila", notes: "Kırmızı meyveler · Kakao · Bal" },
  { name: "Ethiopia Sidamo", notes: "Yasemin · Bergamot · Şeftali" }
];

export default function Home() {
  return <main>
    <header className="site-header">
      <a className="wordmark" href="/">FOR COFFEE<span>®</span></a>
      <nav><a href="#kahveler">Kahveler</a><a href="#akademi">Kahve Akademisi</a><a href="#hikaye">Hikâyemiz</a></nav>
      <a className="header-action" href="#kahveler">Koleksiyonu keşfet ↗</a>
    </header>
    <section className="hero">
      <p className="eyebrow">SPECIALTY COFFEE · ROASTERY · ACADEMY</p>
      <h1>Her fincanda<br/><em>bir keşif.</em></h1>
      <p className="hero-copy">Özenle seçilen çekirdekler, ustalıkla kavrulan kahveler ve keşfedilmeyi bekleyen hikâyeler.</p>
      <a className="button button-dark" href="#kahveler">Kahveleri keşfet ↗</a>
      <div className="hero-index"><span>01 / 03</span><span>ORIGIN · CRAFT · EXPERIENCE</span></div>
    </section>
    <section className="intro" id="hikaye"><p className="eyebrow">OUR PHILOSOPHY</p><h2>İyi kahve, detaylarda<br/>saklı bir <em>sanattır.</em></h2><p>Çiftlikten fincana uzanan yolculukta her ayrıntıya değer veriyoruz. Kaynağı belli, karakteri güçlü ve tazeliğini koruyan kahveler.</p></section>
    <section className="products" id="kahveler">
      <div className="section-heading"><div><p className="eyebrow">THE COLLECTION</p><h2>Öne çıkan <em>kahveler</em></h2></div><a href="#kahveler">Tüm kahveler ↗</a></div>
      <div className="product-grid">{coffees.map((coffee, i) => <article className="product-card" key={coffee.name}><div className={`product-art art-${i+1}`}><span>FOR COFFEE</span><small>№ 0{i+1}</small></div><p className="eyebrow">SINGLE ORIGIN</p><h3>{coffee.name}</h3><p className="notes">{coffee.notes}</p></article>)}</div>
    </section>
    <section className="academy" id="akademi"><p className="eyebrow">COFFEE ROASTING ACADEMY</p><h2>Kahvenin dilini<br/><em>birlikte öğrenelim.</em></h2><p>Kavurmadan demlemeye, çekirdeğin yolculuğunu keşfedin.</p><a className="button button-light" href="#akademi">Akademiyi keşfet ↗</a></section>
    <footer><a className="wordmark" href="/">FOR COFFEE<span>®</span></a><p>Specialty coffee. Thoughtfully crafted.</p><small>© {new Date().getFullYear()} FOR COFFEE. Tüm hakları saklıdır.</small></footer>
  </main>;
}