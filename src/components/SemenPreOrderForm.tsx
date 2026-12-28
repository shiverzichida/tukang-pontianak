"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapPin,
  Navigation,
  MessageCircle,
  Minus,
  Plus,
  CheckCircle2,
  ExternalLink,
  Copy,
  Package,
} from "lucide-react";
import { formatRupiah } from "@/lib/simulatorData";
import { getWaLink } from "@/lib/data";

const SEMEN_UNIT_PRICE = 101000;
const QTY_PRESETS = [10, 25, 50, 100];

export default function SemenPreOrderForm({
  unitPrice = SEMEN_UNIT_PRICE,
  fetchLivePrice = false,
}: {
  unitPrice?: number;
  fetchLivePrice?: boolean;
}) {
  const [liveUnitPrice, setLiveUnitPrice] = useState(unitPrice);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [mapsLink, setMapsLink] = useState("");
  const [qty, setQty] = useState(50);
  const [notes, setNotes] = useState("");

  const [locLoading, setLocLoading] = useState(false);
  const [locMessage, setLocMessage] = useState("");
  const [locError, setLocError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!fetchLivePrice) return;
    fetch("/api/products", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!Array.isArray(data)) return;
        const semen = data.find((p) => p?.id === "prod-semen");
        if (semen && typeof semen.price === "number" && semen.price > 0) {
          setLiveUnitPrice(semen.price);
        }
      })
      .catch(() => {});
  }, [fetchLivePrice]);

  const effectivePrice = fetchLivePrice ? liveUnitPrice : unitPrice;
  const safeQty = Math.max(1, Math.floor(Number(qty) || 1));
  const totalEstimate = safeQty * effectivePrice;

  const formattedMessage = useMemo(() => {
    const lines = [
      "Halo TukangPontianak, saya ingin *PRE-ORDER Semen Conch PCC (50 kg)*:",
      "",
      `• Produk: Semen Conch PCC (50 kg)`,
      `• Harga Satuan: ${formatRupiah(effectivePrice)} / sak`,
      `• Jumlah Pre-Order: ${safeQty.toLocaleString("id-ID")} sak`,
      `• Estimasi Total: ${formatRupiah(totalEstimate)} *(belum termasuk ongkir)*`,
      "",
      "*Data Pemesan:*",
      `• Nama: ${name.trim() || "-"}`,
      `• No. WA / HP: ${phone.trim() || "-"}`,
      `• Alamat Pengiriman: ${address.trim() || "-"}`,
      `• Lokasi Google Maps: ${mapsLink.trim() || "-"}`,
    ];
    if (notes.trim()) {
      lines.push(`• Catatan: ${notes.trim()}`);
    }
    lines.push(
      "",
      "Mohon konfirmasi ketersediaan jadwal pengiriman & ongkir ke lokasi saya. Terima kasih."
    );
    return lines.join("\n");
  }, [address, effectivePrice, mapsLink, name, notes, phone, safeQty, totalEstimate]);

  const handleUseGps = () => {
    setLocError("");
    setLocMessage("");
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocError(
        "Browser tidak mendukung GPS otomatis. Silakan tempel link Google Maps secara manual."
      );
      return;
    }

    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const url = `https://www.google.com/maps?q=${lat},${lng}`;
        setMapsLink(url);
        setLocMessage("Titik lokasi GPS berhasil ditambahkan ✓");
        setLocLoading(false);
      },
      () => {
        setLocError(
          "Gagal mengambil lokasi GPS. Pastikan izin lokasi diaktifkan atau tempel link Share dari Google Maps."
        );
        setLocLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const waUrl = getWaLink(formattedMessage);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="preorder-semen"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 pt-6 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-3xl border-2 border-[#073F32]/15 bg-white shadow-sm">
        <div className="grid lg:grid-cols-12">
          {/* Left Product Highlight */}
          <div className="flex flex-col justify-between bg-[#073F32] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF791C] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                <Package className="h-3.5 w-3.5" />
                Form Pre-Order Khusus
              </span>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                Pre-Order Semen Conch PCC (50 kg)
              </h2>

              <div className="mt-4 flex items-center gap-4 rounded-2xl bg-white/10 p-3.5">
                <img
                  src="/images/materials/semen.jpg"
                  alt="Semen Conch PCC 50 kg"
                  className="h-24 w-24 shrink-0 rounded-xl bg-white object-contain p-1"
                />
                <div>
                  <p className="text-xs font-semibold text-white/75">
                    Harga Pre-Order / Sak
                  </p>
                  <p className="text-2xl font-extrabold text-[#FF791C] sm:text-3xl">
                    {formatRupiah(effectivePrice)}
                  </p>
                  <p className="text-xs font-semibold text-white/80">
                    / sak (Berat bersih 50 kg • SNI)
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/85">
                Amankan stok <strong>Semen Conch PCC 50 kg</strong> Anda lebih
                awal untuk proyek rumah, ruko, maupun toko bangunan di Pontianak
                &amp; Kubu Raya. Isi data pengiriman dan titik Google Maps di
                samping agar tim kami bisa langsung menghitung ongkir &amp;
                jadwal kirim.
              </p>
            </div>

            {/* Live Order Summary */}
            <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/75">
                Ringkasan Pre-Order Anda
              </div>
              <div className="mt-2 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/80">Harga Satuan</span>
                  <span className="font-bold tabular-nums">
                    {formatRupiah(effectivePrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Jumlah Pre-Order</span>
                  <span className="font-bold tabular-nums">
                    {safeQty.toLocaleString("id-ID")} sak
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-white/15 pt-2">
                  <span className="font-bold">Estimasi Total</span>
                  <span className="text-xl font-extrabold tabular-nums text-[#FF791C]">
                    {formatRupiah(totalEstimate)}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-white/70">
                *Belum termasuk ongkos kirim sesuai titik lokasi Google Maps.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-extrabold text-[#073F32]">
              Lengkapi Data Pre-Order &amp; Lokasi Pengiriman
            </h3>
            <p className="mt-1 text-xs text-[#073F32]/70">
              Setelah klik tombol kirim, rincian pesanan akan langsung diteruskan
              ke WhatsApp resmi TukangPontianak (<strong>0896-1932-0345</strong>).
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Qty Selector */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#073F32]">
                  Jumlah yang Ingin di Pre-Order (Sak) *
                </label>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <div className="flex items-center rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] p-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 5))}
                      className="flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg bg-white text-[#073F32] shadow-xs hover:bg-[#073F32] hover:text-white"
                      aria-label="Kurangi jumlah"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      value={safeQty.toLocaleString("id-ID")}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setQty(raw ? Math.max(1, Number(raw)) : 1);
                      }}
                      className="min-h-[42px] w-24 bg-transparent text-center text-base font-extrabold tabular-nums text-[#073F32] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 5)}
                      className="flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg bg-white text-[#073F32] shadow-xs hover:bg-[#073F32] hover:text-white"
                      aria-label="Tambah jumlah"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    <span className="pr-3 text-xs font-bold text-[#073F32]/70">
                      sak
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {QTY_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setQty(preset)}
                        className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                          safeQty === preset
                            ? "border-[#073F32] bg-[#073F32] text-white"
                            : "border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32] hover:border-[#FF791C]"
                        }`}
                      >
                        {preset} sak
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="po-name"
                    className="mb-1 block text-xs font-bold text-[#073F32]"
                  >
                    Nama Lengkap / Toko / Proyek *
                  </label>
                  <input
                    id="po-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi / TB. Harapan Bunda"
                    className="min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3.5 text-sm font-semibold text-[#073F32] placeholder:font-normal focus:border-[#073F32] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="po-phone"
                    className="mb-1 block text-xs font-bold text-[#073F32]"
                  >
                    No. WhatsApp / HP Aktif *
                  </label>
                  <input
                    id="po-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 0812-3456-7890"
                    className="min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3.5 text-sm font-semibold text-[#073F32] placeholder:font-normal focus:border-[#073F32] focus:outline-none"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="po-address"
                  className="mb-1 block text-xs font-bold text-[#073F32]"
                >
                  Alamat Pengiriman Lengkap *
                </label>
                <textarea
                  id="po-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Nama jalan, gang, nomor rumah/toko, patokan, dan kecamatan (misal: Jl. Petani, Pontianak Kota)"
                  className="w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] p-3 text-sm font-semibold text-[#073F32] placeholder:font-normal focus:border-[#073F32] focus:outline-none"
                />
              </div>

              {/* Google Maps Share Location */}
              <div>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="po-maps"
                    className="text-xs font-bold text-[#073F32]"
                  >
                    Share Lokasi Google Maps *
                  </label>
                  <button
                    type="button"
                    onClick={handleUseGps}
                    disabled={locLoading}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#073F32]/10 px-3 py-1 text-[11px] font-bold text-[#073F32] transition hover:bg-[#073F32] hover:text-white disabled:opacity-60"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    {locLoading
                      ? "Mengambil lokasi GPS..."
                      : "Ambil Lokasi GPS Saat Ini"}
                  </button>
                </div>

                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FF791C]" />
                  <input
                    id="po-maps"
                    type="url"
                    required
                    value={mapsLink}
                    onChange={(e) => setMapsLink(e.target.value)}
                    placeholder="Tempel link Google Maps (https://maps.app.goo.gl/... atau klik GPS di atas)"
                    className="min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] pl-10 pr-3.5 text-sm font-semibold text-[#073F32] placeholder:font-normal focus:border-[#073F32] focus:outline-none"
                  />
                </div>

                {locMessage && (
                  <p className="mt-1.5 text-xs font-bold text-[#16A34A]">
                    {locMessage}
                  </p>
                )}
                {locError && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">
                    {locError}
                  </p>
                )}
                {mapsLink.startsWith("http") && (
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#073F32] underline hover:text-[#FF791C]"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Cek titik lokasi di Google Maps
                  </a>
                )}
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="po-notes"
                  className="mb-1 block text-xs font-bold text-[#073F32]"
                >
                  Catatan Tambahan (Opsional)
                </label>
                <input
                  id="po-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Akses masuk truk/pickup, jam bongkar, minta nota/invoice"
                  className="min-h-[42px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3.5 text-sm text-[#073F32] placeholder:text-[#073F32]/45 focus:border-[#073F32] focus:outline-none"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#e56812]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Kirim Pre-Order via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#073F32]/20 bg-white px-4 py-3 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0]"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Salin Format
                    </>
                  )}
                </button>
              </div>

              {submitted && (
                <div className="rounded-xl border border-[#16A34A]/30 bg-[#16A34A]/10 px-4 py-2.5 text-xs font-semibold text-[#15803D]">
                  Tab WhatsApp dibuka dengan rincian pre-order Anda. Jika tidak
                  terbuka otomatis, klik{" "}
                  <a
                    href={getWaLink(formattedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-extrabold underline"
                  >
                    tautan WhatsApp ini
                  </a>
                  .
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
