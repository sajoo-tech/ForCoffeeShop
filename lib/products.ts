export type CoffeeCategory = "single-origin" | "espresso-blend" | "filter-blend";

export type CoffeeProduct = {
  slug: string;
  name: string;
  category: CoffeeCategory;
  categoryLabel: string;
  origin: string;
  description: string;
};

export const products: CoffeeProduct[] = [
  { slug: "guatemala-antigua", name: "Guatemala Antigua", category: "single-origin", categoryLabel: "Single Origin", origin: "Guatemala", description: "Antigua bölgesinden seçilmiş nitelikli Arabica kahvesi." },
  { slug: "peru-papagayo", name: "Peru Papagayo", category: "single-origin", categoryLabel: "Single Origin", origin: "Peru", description: "Papagayo yöresinden Grade 1 kalite Arabica." },
  { slug: "colombia-huila", name: "Colombia Huila", category: "single-origin", categoryLabel: "Single Origin", origin: "Kolombiya", description: "Huila bölgesinin karakterini taşıyan nitelikli kahve." },
  { slug: "ethiopia-sidamo", name: "Ethiopia Sidamo", category: "single-origin", categoryLabel: "Single Origin", origin: "Etiyopya", description: "Sidamo bölgesinden seçilmiş Grade 1 Arabica." },
  { slug: "peru-ecoforest", name: "Peru Ecoforest", category: "single-origin", categoryLabel: "Single Origin", origin: "Peru", description: "Peru'nun seçkin kahve üretim bölgelerinden." },
  { slug: "uganda-bigusi", name: "Uganda Bigusi", category: "single-origin", categoryLabel: "Single Origin", origin: "Uganda", description: "Bigusi yöresinden nitelikli kahve." },
  { slug: "sumatra-blue-batak", name: "Sumatra Blue Batak", category: "single-origin", categoryLabel: "Single Origin", origin: "Endonezya", description: "Sumatra bölgesinden karakteristik Arabica." },
  { slug: "costa-rica-tarrazu", name: "Costa Rica Tarrazu", category: "single-origin", categoryLabel: "Single Origin", origin: "Kosta Rika", description: "Tarrazu bölgesinden seçilmiş Arabica." },
  { slug: "kenya-aa", name: "Kenya AA", category: "single-origin", categoryLabel: "Single Origin", origin: "Kenya", description: "Kenya'nın AA sınıfı seçkin kahve çekirdekleri." },
  { slug: "honduras-shg", name: "Honduras SHG", category: "single-origin", categoryLabel: "Single Origin", origin: "Honduras", description: "SHG sınıfında yüksek rakım kahvesi." },
  { slug: "nicaragua", name: "Nicaragua", category: "single-origin", categoryLabel: "Single Origin", origin: "Nikaragua", description: "Nikaragua'dan seçilmiş Arabica kahvesi." },
  { slug: "maragogype", name: "Maragogype", category: "single-origin", categoryLabel: "Single Origin", origin: "Orta Amerika", description: "Büyük çekirdek yapısıyla tanınan Arabica varyetesi." },
  { slug: "tanzania-peaberry", name: "Tanzania Peaberry", category: "single-origin", categoryLabel: "Single Origin", origin: "Tanzanya", description: "Peaberry çekirdek seçkisinden nitelikli kahve." },
  { slug: "colombia-supremo", name: "Colombia Supremo", category: "single-origin", categoryLabel: "Single Origin", origin: "Kolombiya", description: "Supremo sınıfında seçilmiş Kolombiya Arabica." },
  { slug: "jamaica-blue-mountain", name: "Jamaica Blue Mountain", category: "single-origin", categoryLabel: "Single Origin", origin: "Jamaika", description: "Blue Mountain yöresinden özel kahve seçkisi." },
  { slug: "special-espresso-blend", name: "Special Espresso Blend", category: "espresso-blend", categoryLabel: "Espresso Harmanı", origin: "Guatemala · Kolombiya · Kosta Rika", description: "Guatemala, Colombia ve Costa Rica Arabica çekirdeklerinden espresso harmanı." },
  { slug: "king-espresso-blend", name: "King Espresso Blend", category: "espresso-blend", categoryLabel: "Espresso Harmanı", origin: "FOR COFFEE harmanı", description: "Espresso hazırlığı için geliştirilmiş özel harman." },
  { slug: "signature-filter-blend", name: "Signature Filter Blend", category: "filter-blend", categoryLabel: "Filtre Kahve Harmanı", origin: "FOR COFFEE harmanı", description: "Filtre demleme yöntemleri için özel harman." }
];