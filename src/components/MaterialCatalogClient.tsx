"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, ArrowRight, Package, Box } from "lucide-react";
import {
  DEFAULT_MATERIAL_PRICES,
  formatRupiah,
  type MaterialPrices,
} from "@/lib/simulatorData";
import { SEO_MATERIALS } from "@/lib/materialSeoData";
import { getWaLink } from "@/lib/data";

export default function MaterialCatalogClient() {
  const [prices, setPrices] = useState<MaterialPrices>(DEFAULT_MATERIAL_PRICES);

  useEffect(() => {
    fetch("/api/prices", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPrices((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {});
  }, []);

  const extraItems: {
    name: string;
    unit: string;
    price: number;
    desc: string;
  }[] = [
    {
      name: "Besi Begel / Cincin (Ø6/8)",
      unit: "batang",
      price: prices.besiBegel,
      desc: "Panjang 12m untuk cincin pengikat sloof dan kolom.",
    },
    {
      name: "Kawat Bendrat & Paku Bekisting",
      unit: "kg",
      price: prices.kawatPaku,
      desc: "Kawat ikat besi beton dan paku ukuran 5–10 cm.",
    },
    {
      name: "Papan Mal / Bekisting",
      unit: "lembar",
      price: prices.papanMal,
      desc: "Papan cetakan cor tapak cakar ayam, sloof & kolom.",
    },
    {
      name: "Rangka Baja Ringan & Atap",
      unit: "m²",
      price: prices.atapBajaRingan,
      desc: "Kanal C, reng baja ringan & penutup atap spandek/metal.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SEO_MATERIALS.map((item) => {
          const price = prices[item.priceKey];
          const waHref = getWaLink(
            `Halo TukangPontianak, saya ingin pesan / tanya harga "${item.name}" (${formatRupiah(price)} / ${item.unit}).`
          );

          return (
            <div
              key={item.slug}
              className="flex flex-col justify-between rounded-3xl border border-[#073F32]/10 bg-white p-6 shadow-xs transition hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F7F6F0] text-[#073F32]">
                    <Package className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-extrabold text-[#FF791C]">
                    / {item.unit}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-extrabold text-[#073F32]">
                  {item.name}
                </h2>
                <p className="mt-1 text-2xl font-extrabold text-[#FF791C]">
                  {formatRupiah(price)}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#073F32]/75">
                  {item.heroDesc}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#073F32]/10 pt-4">
                <Link
                  href={`/material/${item.slug}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-xl border border-[#073F32]/20 bg-white px-3 py-2 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
                >
                  Detail
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FF791C] px-3 py-2 text-xs font-bold text-white hover:bg-[#e56812]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Pesan WA
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Material Struktur Pendukung Lainnya */}
      <div className="mt-10 rounded-3xl border border-[#073F32]/10 bg-white p-6">
        <h2 className="text-lg font-extrabold text-[#073F32]">
          Material Struktur &amp; Atap Lainnya
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {extraItems.map((ex) => (
            <div
              key={ex.name}
              className="rounded-2xl border border-[#073F32]/10 bg-[#F7F6F0] p-4"
            >
              <p className="text-sm font-extrabold text-[#073F32]">{ex.name}</p>
              <p className="mt-1 text-lg font-extrabold text-[#FF791C]">
                {formatRupiah(ex.price)}{" "}
                <span className="text-xs font-bold text-[#073F32]/65">
                  / {ex.unit}
                </span>
              </p>
              <p className="mt-1.5 text-xs text-[#073F32]/75">{ex.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#073F32] p-5 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-extrabold">
              Bingung hitung butuh berapa sak semen, m³ pasir, atau batang
              cerucuk?
            </p>
            <p className="mt-0.5 text-xs text-white/80">
              Coba Simulator Denah 3D kami — langsung keluar jumlah kebutuhan
              bahan otomatis.
            </p>
          </div>
          <Link
            href="/simulator"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#FF791C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e56812]"
          >
            <Box className="h-4 w-4" />
            Hitung di Simulator 3D
          </Link>
        </div>
      </div>
    </div>
  );
}
