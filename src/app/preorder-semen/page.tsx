import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Truck, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import SemenPreOrderForm from "@/components/SemenPreOrderForm";
import { BUSINESS_INFO, SITE_URL } from "@/lib/seoData";

export const metadata: Metadata = {
  title:
    "Pre-Order Semen Conch PCC 50 kg Pontianak (Rp 101.000/sak) | TukangPontianak",
  description:
    "Form Pre-Order khusus Semen Conch PCC (50 kg) SNI di Pontianak & Kubu Raya harga Rp 101.000 per sak. Pilih jumlah sak, isi alamat & share lokasi Google Maps langsung ke WhatsApp.",
  alternates: {
    canonical: `${SITE_URL}/preorder-semen`,
  },
  openGraph: {
    title:
      "Pre-Order Semen Conch PCC 50 kg Pontianak — Rp 101.000/sak | TukangPontianak",
    description:
      "Pesan Pre-Order Semen Conch PCC 50 kg SNI Pontianak dengan mudah. Isi jumlah sak, alamat lengkap & share lokasi Google Maps langsung kirim ke WhatsApp.",
    url: `${SITE_URL}/preorder-semen`,
    locale: "id_ID",
    type: "website",
    images: [`${SITE_URL}/images/materials/semen.jpg`],
  },
};

export default function PreOrderSemenPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F7F6F0] pb-16">
        {/* Compact Header */}
        <section className="border-b border-[#073F32]/10 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
                <MapPin className="h-3.5 w-3.5" />
                Khusus Pengiriman Pontianak, Sungai Raya &amp; Kubu Raya
              </span>
              <Link
                href="/material"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#073F32]/75 hover:text-[#FF791C]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Lihat Katalog Material Lain
              </Link>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold text-[#073F32] sm:text-3xl">
              Pre-Order Semen Conch PCC (50 kg)
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#073F32]/75">
              Halaman pemesanan khusus Semen Conch PCC SNI 15-7064-2004 kemasan
              50 kg. Isi formulir di bawah agar tim kami segera konfirmasi stok,
              ongkir, dan jadwal pengiriman.
            </p>
          </div>
        </section>

        {/* Dedicated Semen Pre-Order Form */}
        <SemenPreOrderForm fetchLivePrice />

        {/* Trust Points */}
        <section className="mx-auto mt-8 max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl border border-[#073F32]/10 bg-white p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
              <div>
                <h2 className="text-xs font-extrabold text-[#073F32]">
                  Resmi SNI 15-7064-2004
                </h2>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#073F32]/70">
                  Semen Conch PCC 50 kg stok baru, kering, dan bebas gumpalan.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[#073F32]/10 bg-white p-4">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF791C]" />
              <div>
                <h2 className="text-xs font-extrabold text-[#073F32]">
                  Kirim ke Lokasi Proyek
                </h2>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#073F32]/70">
                  Melayani Kota Pontianak, Sungai Raya, Sungai Kakap &amp; Kubu
                  Raya.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[#073F32]/10 bg-white p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#073F32]" />
              <div>
                <h2 className="text-xs font-extrabold text-[#073F32]">
                  Kontak &amp; Alamat Kami
                </h2>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#073F32]/70">
                  WA {BUSINESS_INFO.phoneDisplay} &bull;{" "}
                  {BUSINESS_INFO.streetAddress}, Pontianak Kota.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
