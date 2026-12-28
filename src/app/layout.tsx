import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS_INFO, SITE_URL } from "@/lib/seoData";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "TukangPontianak | Jasa Tukang, Bangun Rumah, Ruko & Renovasi Pontianak Kalbar",
    template: "%s",
  },
  description:
    "Jasa tukang bangunan, bangun rumah, bangun ruko, renovasi, listrik, plumbing & pondasi cerucuk gambut terpercaya di Pontianak, Kubu Raya, dan Kalimantan Barat. Dilengkapi Simulator 3D Denah & RAB.",
  keywords: [
    "jasa tukang pontianak",
    "jasa tukang kalbar",
    "tukang bangunan pontianak",
    "jasa bangun rumah pontianak",
    "jasa bangun ruko pontianak",
    "jasa renovasi rumah pontianak",
    "kontraktor rumah pontianak",
    "pondasi cerucuk pontianak",
    "jasa tukang kubu raya",
    "jual semen pontianak",
    "semen conch pontianak",
    "semen rajawali pontianak",
    "semen tiga roda pontianak",
    "harga semen pontianak",
    "harga semen pontianak 2027",
    "supplier semen pontianak",
    "kanopi cordoba pontianak",
    "kanopi cremona pontianak",
    "harga kanopi per meter pontianak",
    "pagar minimalis modern pontianak",
    "jasa pasang kanopi pontianak",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "TukangPontianak",
    title:
      "TukangPontianak | Jasa Tukang, Bangun Rumah, Ruko & Renovasi Pontianak Kalbar",
    description:
      "Cari tukang bangunan, kontraktor bangun rumah & ruko, atau hitung RAB dengan Simulator 3D Denah & Pondasi Gambut di Pontianak & Kalbar.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "7sR1NfQHQJdYGwXudO22XDCt1nR-vFhlKrQKrLbGdxs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: BUSINESS_INFO.name,
    url: SITE_URL,
    telephone: BUSINESS_INFO.phoneIntl,
    hasMap: BUSINESS_INFO.mapsUrl,
    priceRange: "Rp150.000 - Rp5.200.000",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.streetAddress,
      addressLocality: BUSINESS_INFO.addressLocality,
      addressRegion: BUSINESS_INFO.addressRegion,
      postalCode: BUSINESS_INFO.postalCode,
      addressCountry: BUSINESS_INFO.addressCountry,
    },
    areaServed: [
      "Pontianak",
      "Pontianak Kota",
      "Pontianak Selatan",
      "Pontianak Tenggara",
      "Pontianak Timur",
      "Pontianak Barat",
      "Pontianak Utara",
      "Kubu Raya",
      "Sungai Raya",
      "Mempawah",
      "Singkawang",
      "Kalimantan Barat",
    ],
    sameAs: [BUSINESS_INFO.mapsUrl],
  };

  return (
    <html lang="id" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F7F6F0] text-[#073F32] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
