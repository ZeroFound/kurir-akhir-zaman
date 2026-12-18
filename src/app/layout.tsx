import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { tariffTiers } from "@/config/tariffs";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const areaKeywords = ["Pancor", "Selong", "Rakam"];

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.brand.name} — Kurir Lokal Pancor, Selong & Rakam`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    "Kurir lokal dan jasa titip untuk Pancor, Selong, Rakam, dan sekitarnya, Lombok Timur. Antar cepat, tarif bersahabat, transparan sejak awal.",
  keywords: [
    "kurir Lombok Timur",
    "kurir Pancor",
    "kurir Selong",
    "jasa titip",
    "kurir lokal NTB",
    ...areaKeywords,
  ],
  authors: [{ name: siteConfig.brand.name }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description: siteConfig.brand.description,
    siteName: siteConfig.brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description: siteConfig.brand.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10295d",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.brand.name,
  description: siteConfig.brand.description,
  slogan: siteConfig.brand.tagline,
  areaServed: [
    { "@type": "Place", name: "Pancor, Lombok Timur" },
    { "@type": "Place", name: "Selong, Lombok Timur" },
    { "@type": "Place", name: "Rakam, Lombok Timur" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lombok Timur",
    addressRegion: "Nusa Tenggara Barat",
    addressCountry: "ID",
  },
  telephone: `+${siteConfig.whatsapp.number}`,
  priceRange: `Rp${tariffTiers[0].priceMin} - Rp${tariffTiers[2].priceMax}`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="font-sans">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Langsung ke konten utama
        </a>
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
