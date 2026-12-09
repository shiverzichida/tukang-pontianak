import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import MaterialCatalogClient from "@/components/MaterialCatalogClient";
import { SITE_URL } from "@/lib/seoData";

export const metadata: Metadata = {
  title:
    "Daftar Harga & Jual Bahan Bangunan Pontianak (Semen, Pasir, Batu, Besi, Cerucuk) | TukangPontianak",
  description:
    "Cek harga terbaru dan pesan bahan bangunan di Pontianak & Kubu Raya: kayu cerucuk, pasir cor, batu split, semen 50kg, besi beton, tanah timbun, batako & baja ringan.",
  alternates: {
    canonical: `${SITE_URL}/material`,
  },
  openGraph: {
    title:
      "Daftar Harga & Jual Bahan Bangunan Pontianak | TukangPontianak",
    description:
      "Informasi harga material struktur rumah di Pontianak dan Kalbar. Pesan langsung via WhatsApp atau hitung kebutuhan di Simulator 3D.",
    url: `${SITE_URL}/material`,
    locale: "id_ID",
    type: "website",
  },
};

export default function MaterialCatalogPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F7F6F0] pb-16">
        <section className="border-b border-[#073F32]/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
              <MapPin className="h-3.5 w-3.5" />
              Pengiriman Pontianak, Sungai Raya &amp; Kubu Raya
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold text-[#073F32] sm:text-3xl">
              Daftar Harga &amp; Pesan Bahan Bangunan Pontianak
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#073F32]/75">
              Harga acuan material struktur rumah dan ruko di Pontianak. Anda
              bisa memesan material saja atau sekalian paket pengerjaan oleh
              mitra tukang kami.
            </p>
          </div>
        </section>

        <MaterialCatalogClient />
      </main>
    </>
  );
}
