import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "TukangPontianak | Marketplace Jasa Tukang & Renovasi Rumah Pontianak",
  description:
    "Cari tukang bangunan, renovasi rumah, listrik, plumbing, cat, hingga bangun rumah terpercaya di Pontianak & Kubu Raya. Bandingkan mitra atau minta dicarikan tukang via WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F7F6F0] text-[#073F32] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
