import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FOR COFFEE | Specialty Coffee",
  description: "Nitelikli kahveler, kavurma sanatı ve kahve akademisi.",
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}