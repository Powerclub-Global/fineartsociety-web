import type { Metadata } from "next";
import { Cinzel, Newsreader, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE, performers } from "@/lib/content";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", style: ["normal", "italic"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Fine Art Society", template: "%s | Fine Art Society" },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", images: ["/gallery.png"] },
  twitter: { card: "summary_large_image" },
  robots: process.env.VERCEL_ENV === "production" ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${newsreader.variable} ${inter.variable}`}>
      <body>
        <Header showMusic={performers.length > 0} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
