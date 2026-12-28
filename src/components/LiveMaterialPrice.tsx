"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import {
  DEFAULT_MATERIAL_PRICES,
  formatRupiah,
  type MaterialPrices,
} from "@/lib/simulatorData";
import { getWaLink } from "@/lib/data";
import { BUSINESS_INFO } from "@/lib/seoData";

interface LiveMaterialPriceProps {
  priceKey?: keyof MaterialPrices;
  staticPrice?: number;
  productId?: string;
  secondaryPriceKey?: keyof MaterialPrices;
  secondaryLabel?: string;
  secondaryUnit?: string;
  unit: string;
  materialName: string;
}

export default function LiveMaterialPrice({
  priceKey,
  staticPrice,
  productId,
  secondaryPriceKey,
  secondaryLabel,
  secondaryUnit,
  unit,
  materialName,
}: LiveMaterialPriceProps) {
  const [prices, setPrices] = useState<MaterialPrices>(DEFAULT_MATERIAL_PRICES);
  const [productPrice, setProductPrice] = useState<number | null>(
    staticPrice ?? null
  );

  useEffect(() => {
    if (priceKey) {
      fetch("/api/prices", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data) setPrices((prev) => ({ ...prev, ...data }));
        })
        .catch(() => {});
    }
    if (productId) {
      fetch("/api/products", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!Array.isArray(data)) return;
          const found = data.find((p) => p?.id === productId);
          if (found && typeof found.price === "number" && found.price > 0) {
            setProductPrice(found.price);
          }
        })
        .catch(() => {});
    }
  }, [priceKey, productId]);

  const mainPrice = priceKey
    ? prices[priceKey]
    : (productPrice ?? staticPrice ?? null);
  const secondaryPrice = secondaryPriceKey ? prices[secondaryPriceKey] : null;

  const waHref = getWaLink(
    mainPrice !== null && mainPrice > 0
      ? `Halo TukangPontianak, saya ingin memesan / cek stok "${materialName}" (acuan harga di web: ${formatRupiah(mainPrice)} / ${unit}). Lokasi pengiriman di Pontianak.`
      : `Halo TukangPontianak, saya ingin menanyakan stok dan harga terbaru "${materialName}" (${unit}). Lokasi pengiriman di Pontianak.`
  );

  return (
    <div className="rounded-3xl border border-[#073F32]/15 bg-white p-6 shadow-xs">
      <p className="text-xs font-bold uppercase tracking-wider text-[#FF791C]">
        Estimasi Harga Satuan Pontianak
      </p>
      <div className="mt-2 flex flex-wrap items-baseline gap-2">
        {mainPrice !== null && mainPrice > 0 ? (
          <>
            <span className="text-3xl font-extrabold text-[#073F32]">
              {formatRupiah(mainPrice)}
            </span>
            <span className="text-sm font-bold text-[#073F32]/65">
              / {unit}
            </span>
          </>
        ) : (
          <span className="text-2xl font-extrabold text-[#073F32]">
            Cek Harga via WA
          </span>
        )}
      </div>

      {secondaryPrice !== null && secondaryLabel && secondaryUnit && (
        <div className="mt-3 rounded-2xl bg-[#F7F6F0] px-4 py-2.5 text-xs font-bold text-[#073F32]">
          {secondaryLabel}:{" "}
          <span className="text-[#FF791C]">
            {formatRupiah(secondaryPrice)} / {secondaryUnit}
          </span>
        </div>
      )}

      <p className="mt-3 text-xs text-[#073F32]/70">
        *Harga dapat menyesuaikan jarak antar di wilayah Pontianak &amp; Kubu
        Raya serta jumlah pesanan.
      </p>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#e56812]"
      >
        <MessageCircle className="h-4 w-4" />
        Pesan / Tanya Stok via WA ({BUSINESS_INFO.phoneDisplay})
      </a>
    </div>
  );
}
