const highlights = [
  { number: "01", title: "Kaynağı belli", text: "Her kahvenin yetiştiği bölgeyi, çiftliğini ve karakterini önemsiyoruz." },
  { number: "02", title: "Özenle kavrulmuş", text: "Çekirdeğin potansiyelini ortaya çıkaran kontrollü kavurma yaklaşımı." },
  { number: "03", title: "Bilgiyle paylaşılan", text: "Kahveyi yalnızca sunmuyor, keşfetmeniz için bilgisini de paylaşıyoruz." }
];

const coffees = [
  { name: "Guatemala Antigua", notes: "Sütlü çikolata · Badem · Karamel", origin: "GUATEMALA", code: "01" },
  { name: "Colombia Huila", notes: "Kırmızı meyveler · Kakao · Bal", origin: "COLOMBIA", code: "02" },
  { name: "Ethiopia Sidamo", notes: "Yasemin · Bergamot · Şeftali", origin: "ETHIOPIA", code: "03" }
];

export default function Home() {
  return <main className="home">
    <header className="site-header">
      <a className="wordmark" href="/">FOR COFFEE<span>®</span></a>
      <nav aria-label="Ana sayfa bağlantıları"><a href="/kahveler">Kahveler</a><a href="#akademi">Kahve Akademisi</a><a href="#hikaye">Hikâyemiz</a></nav>
      <a className="header-action" href="/kahveler">Koleksiyonu keşfet <span>↗</span></a>
    </header>

    <section className="hero hero-editorial">
      <div className="hero-main">
        <p className="eyebrow">SPECIALTY COFFEE · ROASTERY · ACADEMY</p>
        <h1>Her fincanda<br/><em>bir keşif.</em></h1>
        <p className="hero-copy">Kahvenin kaynağına saygı, kavurmada ustalık ve her fincanda yeni bir hikâye.</p>
        <a className="button button-dark" href="/kahveler">Kahveleri keşfet <span>↗</span></a>
      </div>
      <div className="hero-art" aria-label="FOR COFFEE marka kompozisyonu">
        <div className="hero-art-frame"><span className="hero-art-top">THE ART OF SPECIALTY COFFEE</span><div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div><div className="hero-art-center"><span>F</span><i>®</i></div><span className="hero-art-bottom">ORIGIN / CRAFT / EXPERIENCE</span></div>
        <span className="hero-side-note">EST. FOR THE LOVE OF COFFEE</span>
      </div>
      <div className="hero-index"><span>01 — 03</span><span>ROASTED WITH INTENTION</span></div>
    </section>

    <section className="brand-statement" id="hikaye">
      <div className="statement-label"><span className="gold-rule"></span><p className="eyebrow">OUR PHILOSOPHY</p></div>
      <div><h2>İyi kahve,<br/>detaylarda saklı<br/><em>bir sanattır.</em></h2><p className="statement-copy">Çiftlikten fincana uzanan yolculukta her ayrıntıya değer veriyoruz. Kaynağı belli, karakteri güçlü ve özenle kavrulmuş kahveler.</p></div>
      <div className="statement-index">F / C<br/><span>EST. 2024</span></div>
    </section>

    <section className="collection-preview" id="kahveler">
      <div className="section-heading"><div><p className="eyebrow">THE FOR COFFEE SELECTION</p><h2>Keşfedilmeyi bekleyen<br/><em>karakterler.</em></h2></div><a href="/kahveler">Tüm kahveler <span>↗</span></a></div>
      <div className="product-grid">{coffees.map((coffee, i) => <article className="product-card" key={coffee.name}>
        <a className={`product-art product-art-editorial art-${i+1}`} href="/kahveler"><span className="product-art-brand">FOR COFFEE</span><span className="product-art-origin">{coffee.origin}</span><small>№ {coffee.code}</small></a>
        <div className="product-meta"><p className="eyebrow">SINGLE ORIGIN</p><span>{coffee.code} / 03</span></div><h3>{coffee.name}</h3><p className="notes">{coffee.notes}</p><a className="text-link" href="/kahveler">Kahveyi keşfet ↗</a>
      </article>)}</div>
    </section>

    <section className="craft-section">
      <div className="craft-visual"><div className="craft-visual-inner"><span className="craft-monogram">F</span><span className="craft-caption">COFFEE IS A CRAFT</span><span className="craft-serial">FC — 001</span></div></div>
      <div className="craft-copy"><p className="eyebrow">FROM GREEN TO GOLD</p><h2>Her çekirdeğin<br/>anlatacak bir<br/><em>hikâyesi var.</em></h2><p>Kavurma, bizim için yalnızca bir işlem değil; çekirdeğin yetiştiği toprağa ve emeğe duyulan saygının devamı.</p><a className="text-link" href="#akademi">Kavurma yaklaşımımızı keşfet ↗</a></div>
    </section>

    <section className="values-section">
      <div className="values-heading"><p className="eyebrow">THE FOR COFFEE APPROACH</p><h2>İyi kahvenin<br/><em>üç temel adımı.</em></h2></div>
      <div className="values-list">{highlights.map((item) => <article className="value-item" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><b>↗</b></article>)}</div>
    </section>

    <section className="academy" id="akademi"><div className="academy-inner"><p className="eyebrow">COFFEE ROASTING ACADEMY</p><h2>Kahvenin dilini<br/><em>birlikte öğrenelim.</em></h2><p>Kavurmadan demlemeye, çekirdeğin yolculuğunu keşfedin. Merak edenler ve profesyoneller için bilgi, deneyim ve ilham.</p><a className="button button-light" href="#akademi">Akademiyi keşfet <span>↗</span></a></div><span className="academy-mark">FC / ACADEMY</span></section>

    <section className="closing-note"><p className="eyebrow">A GOOD CUP. A GOOD STORY.</p><h2>Her gün, yeni bir<br/><em>keşif.</em></h2><a href="/kahveler" className="text-link">FOR COFFEE koleksiyonunu keşfet ↗</a></section>

    <footer className="home-footer"><a className="wordmark" href="/">FOR COFFEE<span>®</span></a><p>Specialty coffee. Thoughtfully crafted.</p><small>© {new Date().getFullYear()} FOR COFFEE. Tüm hakları saklıdır.</small></footer>
  </main>;
}