import type { Metadata } from "next";
import "./globals.css";
import "./for-coffee-design.css";

export const metadata: Metadata = {
  title: "FOR COFFEE | Grade 1 Nitelikli Kahve",
  description: "Özenle seçilmiş kahve kökenleri, uzman kavurma yaklaşımı ve FOR COFFEE Kahve Akademisi.",
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
