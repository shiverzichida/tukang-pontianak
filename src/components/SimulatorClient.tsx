"use client";

import { useState, useMemo, useEffect } from "react";
import {
  MessageCircle,
  Printer,
  CheckCircle2,
  Minus,
  Plus,
  MapPin,
} from "lucide-react";
import {
  HOUSE_PRESETS,
  HOUSE_STYLES,
  DEFAULT_MATERIAL_PRICES,
  calculateRAB,
  formatRupiah,
  type BuildPackage,
  type HouseStyle,
  type MaterialPrices,
  type SoilType,
} from "@/lib/simulatorData";
import { getWaLink } from "@/lib/data";
import House3DCanvas from "@/components/House3DCanvas";
import House2DPlan from "@/components/House2DPlan";

function Stepper({
  label,
  value,
  unit,
  step = 0.5,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  unit: string;
  step?: number;
  min: number;
  max: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="rounded-2xl border border-[#073F32]/15 bg-[#F7F6F0] p-3">
      <span className="block text-xs font-bold text-[#073F32]/80">{label}</span>
      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, +(value - step).toFixed(2)))}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#073F32]/15 bg-white text-[#073F32] hover:bg-[#073F32] hover:text-white"
          aria-label={`Kurangi ${label}`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <div className="text-center">
          <span className="text-base font-extrabold text-[#073F32]">
            {value}
          </span>
          <span className="ml-1 text-xs font-semibold text-[#073F32]/60">
            {unit}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, +(value + step).toFixed(2)))}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#073F32]/15 bg-white text-[#073F32] hover:bg-[#073F32] hover:text-white"
          aria-label={`Tambah ${label}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function SimulatorClient() {
  const [visualMode, setVisualMode] = useState<"3d" | "2d">("3d");

  const [selectedPreset, setSelectedPreset] = useState("tipe50");
  const [width, setWidth] = useState(7);
  const [length, setLength] = useState(7.2);
  const [landWidth, setLandWidth] = useState(10);
  const [landLength, setLandLength] = useState(15);
  const [bedrooms, setBedrooms] = useState(2);
  const [bathrooms, setBathrooms] = useState(1);
  const [floors, setFloors] = useState<1 | 2>(1);
  const [soilType, setSoilType] = useState<SoilType>("gambut");
  const [houseStyle, setHouseStyle] = useState<HouseStyle>("minimalis");
  const [pkg, setPkg] = useState<BuildPackage>("struktur");

  const [prices, setPrices] = useState<MaterialPrices>(DEFAULT_MATERIAL_PRICES);

  useEffect(() => {
    fetch("/api/prices", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPrices((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {});
  }, []);

  const applyPreset = (id: string) => {
    const found = HOUSE_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setSelectedPreset(id);
    setWidth(found.width);
    setLength(found.length);
    setBedrooms(found.bedrooms);
    setBathrooms(found.bathrooms);
  };

  const rab = useMemo(
    () =>
      calculateRAB({
        width,
        length,
        landWidth,
        landLength,
        bedrooms,
        bathrooms,
        floors,
        soilType,
        houseStyle,
        pkg,
        prices,
      }),
    [width, length, landWidth, landLength, bedrooms, bathrooms, floors, soilType, houseStyle, pkg, prices]
  );

  const styleLabel =
    HOUSE_STYLES.find((s) => s.id === houseStyle)?.label ||
    "Rumah Minimalis Modern";

  const pkgLabel =
    pkg === "pondasi"
      ? "Paket 1: Pondasi Bawah (Cerucuk + Cakar Ayam + Sloof)"
      : pkg === "struktur"
        ? "Paket 2: Struktur + Dinding (Pondasi + Kolom + Dinding)"
        : "Paket 3: Siap Huni Standar (Lengkap Atap & Finishing)";

  const waHref = getWaLink(
    `Halo TukangPontianak, saya sudah mencoba Simulator 3D Denah & RAB di website:
- Ukuran Rumah: ${width}m × ${length}m (${floors} Lantai, ${bedrooms} KT, ${bathrooms} KM, Luas Bangunan ${rab.buildingArea} m²)
- Gaya Desain: ${styleLabel}
- Ukuran Tanah: ${landWidth}m × ${landLength}m (${rab.landArea} m²)
- Kondisi Tanah: ${soilType === "gambut" ? "Tanah Gambut / Rawa Pontianak" : "Tanah Keras"}
- Pilihan Paket: ${pkgLabel}
- Kebutuhan Cerucuk: ${rab.totalCerucuk} batang (${rab.foundationPoints} titik pondasi)
- Estimasi Biaya Total: ${formatRupiah(rab.totalCost)}

Mohon bantuannya untuk jadwal survey lokasi & penawaran resminya.`
  );

  return (
    <div className="min-h-screen bg-[#F7F6F0] pb-24">
      {/* Top Simulator Header */}
      <section className="border-b border-[#073F32]/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
            <MapPin className="h-3.5 w-3.5" />
            Khusus Konstruksi Pontianak &amp; Kubu Raya
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-[#073F32] sm:text-3xl">
            Simulator Denah 3D &amp; Estimasi Biaya Bangun Rumah
          </h1>
          <p className="mt-1 text-sm text-[#073F32]/75">
            Simulasikan ukuran rumah, lihat pondasi cerucuk gambut dalam
            tampilan 3D, dan hitung perkiraan biaya bahan + jasa tukang secara
            langsung.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-6 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* LEFT PANEL: 2 Guided Steps */}
        <div className="space-y-5 lg:col-span-5">
          {/* LANGKAH 1 */}
          <div className="rounded-3xl border border-[#073F32]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#073F32] text-xs font-extrabold text-white">
                1
              </span>
              <h2 className="text-base font-extrabold text-[#073F32]">
                Pilih Ukuran Rumah &amp; Tanah Anda
              </h2>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {HOUSE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    selectedPreset === preset.id
                      ? "bg-[#FF791C] text-white shadow-xs"
                      : "border border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32] hover:border-[#FF791C]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Stepper
                label="Lebar Rumah"
                value={width}
                unit="m"
                min={4}
                max={18}
                onChange={(v) => {
                  setSelectedPreset("custom");
                  setWidth(v);
                }}
              />
              <Stepper
                label="Panjang Rumah"
                value={length}
                unit="m"
                min={5}
                max={22}
                onChange={(v) => {
                  setSelectedPreset("custom");
                  setLength(v);
                }}
              />
              <Stepper
                label="Lebar Tanah"
                value={landWidth}
                unit="m"
                min={6}
                max={30}
                onChange={setLandWidth}
              />
              <Stepper
                label="Panjang Tanah"
                value={landLength}
                unit="m"
                min={8}
                max={40}
                onChange={setLandLength}
              />
              <Stepper
                label="Kamar Tidur"
                value={bedrooms}
                unit="kamar"
                step={1}
                min={1}
                max={6}
                onChange={setBedrooms}
              />
              <Stepper
                label="Kamar Mandi"
                value={bathrooms}
                unit="KM"
                step={1}
                min={1}
                max={4}
                onChange={setBathrooms}
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFloors(1)}
                className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  floors === 1
                    ? "border-[#073F32] bg-[#073F32] text-white"
                    : "border-[#073F32]/15 bg-white text-[#073F32]"
                }`}
              >
                Rumah 1 Lantai
              </button>
              <button
                type="button"
                onClick={() => setFloors(2)}
                className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  floors === 2
                    ? "border-[#073F32] bg-[#073F32] text-white"
                    : "border-[#073F32]/15 bg-white text-[#073F32]"
                }`}
              >
                Rumah 2 Lantai
              </button>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#F7F6F0] p-3 text-center text-xs">
              <div>
                <span className="block text-[11px] text-[#073F32]/65">
                  Luas Bangunan
                </span>
                <strong className="text-sm text-[#073F32]">
                  {rab.buildingArea} m²
                </strong>
              </div>
              <div>
                <span className="block text-[11px] text-[#073F32]/65">
                  Sisa Halaman
                </span>
                <strong className="text-sm text-[#16A34A]">
                  {rab.remainingLand} m²
                </strong>
              </div>
              <div>
                <span className="block text-[11px] text-[#073F32]/65">
                  Terbangun
                </span>
                <strong className="text-sm text-[#FF791C]">
                  {rab.kdbPercent}%
                </strong>
              </div>
            </div>
          </div>

          {/* LANGKAH 2 */}
          <div className="rounded-3xl border border-[#073F32]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#073F32] text-xs font-extrabold text-white">
                2
              </span>
              <h2 className="text-base font-extrabold text-[#073F32]">
                Kondisi Tanah &amp; Paket Bangun
              </h2>
            </div>

            <div className="mt-4">
              <p className="text-xs font-bold text-[#073F32]/75">
                Kondisi Lahan di Pontianak:
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSoilType("gambut")}
                  className={`min-h-[44px] rounded-2xl border p-3 text-left transition ${
                    soilType === "gambut"
                      ? "border-[#FF791C] bg-[#FFF7F0]"
                      : "border-[#073F32]/15 bg-white"
                  }`}
                >
                  <p className="text-xs font-extrabold text-[#073F32]">
                    Tanah Gambut / Rawa
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#073F32]/70">
                    Pakai cerucuk rapat &amp; cakar ayam lebar
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setSoilType("keras")}
                  className={`min-h-[44px] rounded-2xl border p-3 text-left transition ${
                    soilType === "keras"
                      ? "border-[#FF791C] bg-[#FFF7F0]"
                      : "border-[#073F32]/15 bg-white"
                  }`}
                >
                  <p className="text-xs font-extrabold text-[#073F32]">
                    Tanah Keras / Timbun Padat
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#073F32]/70">
                    Cerucuk standar &amp; tapak lebih ringkas
                  </p>
                </button>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-bold text-[#073F32]/75">
                Pilih Gaya Arsitektur Rumah:
              </p>
              <div className="mt-2 space-y-2">
                {HOUSE_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setHouseStyle(style.id)}
                    className={`flex min-h-[44px] w-full items-start gap-3 rounded-2xl border p-3 text-left transition ${
                      houseStyle === style.id
                        ? "border-[#FF791C] bg-[#FFF7F0]"
                        : "border-[#073F32]/15 bg-white hover:border-[#FF791C]/50"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        houseStyle === style.id
                          ? "text-[#FF791C]"
                          : "text-[#073F32]/25"
                      }`}
                    />
                    <div>
                      <p className="text-xs font-extrabold text-[#073F32]">
                        {style.label}
                      </p>
                      <p className="text-[11px] text-[#073F32]/70">
                        {style.shortDesc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-bold text-[#073F32]/75">
                Pilih Tahap Pekerjaan:
              </p>
              <div className="mt-2 space-y-2">
                {[
                  {
                    id: "pondasi" as const,
                    title: "Paket 1: Pondasi Bawah Saja",
                    desc: "Cerucuk, galian, cakar ayam, dan balok sloof beton.",
                  },
                  {
                    id: "struktur" as const,
                    title: "Paket 2: Struktur + Dinding",
                    desc: "Pondasi + kolom beton + dinding batako/hebel keliling.",
                  },
                  {
                    id: "siap_huni" as const,
                    title: "Paket 3: Siap Huni Standar",
                    desc: "Lengkap rangka atap baja ringan, keramik, plafon & cat.",
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPkg(item.id)}
                    className={`flex min-h-[44px] w-full items-start gap-3 rounded-2xl border p-3 text-left transition ${
                      pkg === item.id
                        ? "border-[#073F32] bg-[#EEF3EF]"
                        : "border-[#073F32]/15 bg-white hover:border-[#073F32]/40"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        pkg === item.id ? "text-[#073F32]" : "text-[#073F32]/25"
                      }`}
                    />
                    <div>
                      <p className="text-xs font-extrabold text-[#073F32]">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#073F32]/70">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: 3D/2D Visual + Rincian RAB */}
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#073F32] text-xs font-extrabold text-white">
                3
              </span>
              <h2 className="text-base font-extrabold text-[#073F32]">
                Visualisasi 3D &amp; Rincian Biaya (RAB)
              </h2>
            </div>

            <div className="inline-flex rounded-xl border border-[#073F32]/15 bg-white p-1">
              <button
                type="button"
                onClick={() => setVisualMode("3d")}
                className={`min-h-[44px] rounded-lg px-4 py-2 text-xs font-bold transition ${
                  visualMode === "3d"
                    ? "bg-[#073F32] text-white"
                    : "text-[#073F32]/75"
                }`}
              >
                Tampilan 3D
              </button>
              <button
                type="button"
                onClick={() => setVisualMode("2d")}
                className={`min-h-[44px] rounded-lg px-4 py-2 text-xs font-bold transition ${
                  visualMode === "2d"
                    ? "bg-[#073F32] text-white"
                    : "text-[#073F32]/75"
                }`}
              >
                Denah 2D
              </button>
            </div>
          </div>

          {visualMode === "3d" ? (
            <House3DCanvas
              width={width}
              length={length}
              landWidth={landWidth}
              landLength={landLength}
              bedrooms={bedrooms}
              bathrooms={bathrooms}
              floors={floors}
              soilType={soilType}
              houseStyle={houseStyle}
              pkg={pkg}
            />
          ) : (
            <House2DPlan
              width={width}
              length={length}
              landWidth={landWidth}
              landLength={landLength}
              bedrooms={bedrooms}
              bathrooms={bathrooms}
            />
          )}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-[#073F32]/10 bg-white p-3.5">
              <p className="text-[11px] font-semibold text-[#073F32]/65">
                Titik Pondasi
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#073F32]">
                {rab.foundationPoints.toLocaleString("id-ID")} Titik
              </p>
            </div>
            <div className="rounded-2xl border border-[#073F32]/10 bg-white p-3.5">
              <p className="text-[11px] font-semibold text-[#073F32]/65">
                Total Cerucuk
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#FF791C]">
                {rab.totalCerucuk.toLocaleString("id-ID")} Btg
              </p>
            </div>
            <div className="rounded-2xl border border-[#073F32]/10 bg-white p-3.5">
              <p className="text-[11px] font-semibold text-[#073F32]/65">
                Volume Cor Beton
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#073F32]">
                {rab.concreteVolumeM3} m³
              </p>
            </div>
            <div className="rounded-2xl border border-[#073F32]/10 bg-white p-3.5">
              <p className="text-[11px] font-semibold text-[#073F32]/65">
                Estimasi Waktu
              </p>
              <p className="mt-1 text-base font-extrabold text-[#073F32]">
                {rab.estimatedWeeks}
              </p>
            </div>
          </div>

          {/* Rincian Biaya Material & Upah */}
          <div className="rounded-3xl border border-[#073F32]/10 bg-white p-5 shadow-xs">
            <div className="border-b border-[#073F32]/10 pb-3">
              <h3 className="text-base font-extrabold text-[#073F32]">
                Rincian Kebutuhan Bahan &amp; Upah Tukang
              </h3>
              <p className="text-xs text-[#073F32]/65">
                Dihitung otomatis sesuai standar harga material &amp; upah
                tukang di Pontianak.
              </p>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#073F32]/10 text-[#073F32]/60">
                    <th className="py-2 pr-3 font-bold">Item Material / Jasa</th>
                    <th className="py-2 pr-3 font-bold">Kebutuhan</th>
                    <th className="py-2 pr-3 font-bold">Harga Satuan</th>
                    <th className="py-2 text-right font-bold">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#073F32]/10">
                  {rab.items.map((item) => (
                    <tr key={item.name}>
                      <td className="py-2.5 pr-3 font-semibold text-[#073F32]">
                        {item.name}
                      </td>
                      <td className="py-2.5 pr-3 text-[#073F32]/80">
                        {item.qty.toLocaleString("id-ID")} {item.unit}
                      </td>
                      <td className="py-2.5 pr-3 text-[#073F32]/75">
                        {formatRupiah(item.unitPrice)}
                      </td>
                      <td className="py-2.5 text-right font-bold text-[#073F32]">
                        {formatRupiah(item.subtotal)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#F7F6F0]">
                    <td className="py-2.5 pr-3 font-bold text-[#073F32]" colSpan={3}>
                      Subtotal Bahan Material
                    </td>
                    <td className="py-2.5 text-right font-extrabold text-[#073F32]">
                      {formatRupiah(rab.materialSubtotal)}
                    </td>
                  </tr>
                  <tr className="bg-[#FFF7F0]">
                    <td className="py-2.5 pr-3 font-bold text-[#073F32]" colSpan={2}>
                      Upah Jasa Tukang ({floors} Lantai • {rab.buildingArea} m²)
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-[#073F32]/75">
                      {formatRupiah(rab.laborRateUsed)} / m²
                    </td>
                    <td className="py-2.5 text-right font-extrabold text-[#FF791C]">
                      {formatRupiah(rab.laborCost)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Total & Action Buttons */}
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl bg-[#073F32] p-5 text-white sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-white/75">
                  Total Estimasi Biaya ({pkgLabel.split(":")[0]})
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#FF791C]">
                  {formatRupiah(rab.totalCost)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  <Printer className="h-4 w-4" />
                  Cetak / Simpan PDF
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF791C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#e56812]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Kirim ke WhatsApp
                </a>
              </div>
            </div>

            {/* 4 Termin Pembayaran */}
            <div className="mt-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#073F32]/70">
                Simulasi Skema Pembayaran 4 Termin Aman
              </p>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                {rab.termins.map((t) => (
                  <div
                    key={t.label}
                    className="rounded-2xl border border-[#073F32]/10 bg-[#F7F6F0] p-3"
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold text-[#073F32]">
                      <span>{t.label}</span>
                      <span className="text-[#FF791C]">
                        {formatRupiah(t.amount)}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#073F32]/70">
                      {t.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STICKY BOTTOM SUMMARY BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#073F32]/15 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-bold text-[#073F32]/65">
              Estimasi Total ({width}m × {length}m • {floors} Lt)
            </p>
            <p className="text-lg font-extrabold text-[#FF791C] sm:text-xl">
              {formatRupiah(rab.totalCost)}
            </p>
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#15803d] sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            Konsultasi &amp; Survey via WA
          </a>
        </div>
      </div>
    </div>
  );
}
