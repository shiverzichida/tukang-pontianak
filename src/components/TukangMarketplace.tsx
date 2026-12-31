"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  ShieldCheck,
  Star,
  MessageCircle,
  CheckCircle2,
  Home,
  Hammer,
  BrickWall,
  Zap,
  Droplets,
  Paintbrush,
  Layers,
  Umbrella,
  LayoutGrid,
  Wrench,
  ArrowRight,
  Award,
  Scale,
  PhoneCall,
  Calculator,
  X,
  Briefcase,
  Clock,
  Box,
  ExternalLink,
} from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolioData";
import {
  SERVICE_CATEGORIES,
  FEATURED_PARTNERS,
  PONTIANAK_AREAS,
  INSPIRATIONS,
  getWaLink,
  type Partner,
  type ServiceCategory,
} from "@/lib/data";
import { BUSINESS_INFO, SEO_AREAS, SEO_SERVICES } from "@/lib/seoData";

function CategoryIcon({ name }: { name: ServiceCategory["iconName"] }) {
  const cls = "h-7 w-7 text-[#073F32]";
  switch (name) {
    case "home":
      return <Home className={cls} />;
    case "hammer":
      return <Hammer className={cls} />;
    case "brick":
      return <BrickWall className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    case "droplets":
      return <Droplets className={cls} />;
    case "paintbrush":
      return <Paintbrush className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "umbrella":
      return <Umbrella className={cls} />;
    case "grid":
      return <LayoutGrid className={cls} />;
    case "wrench":
      return <Wrench className={cls} />;
  }
}

export default function TukangMarketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("Semua Area Pontianak");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [activePartner, setActivePartner] = useState<Partner | null>(null);

  // Kalkulator Estimasi & Pasang Proyek
  const [calcService, setCalcService] = useState("Renovasi Rumah");
  const [calcScale, setCalcScale] = useState<"harian" | "borongan">("borongan");
  const [calcAreaSize, setCalcAreaSize] = useState<number>(20);
  const [calcLocation, setCalcLocation] = useState("Pontianak Selatan");
  const [calcNotes, setCalcNotes] = useState("");

  const displayedCategories = showAllCategories
    ? SERVICE_CATEGORIES
    : SERVICE_CATEGORIES.slice(0, 6);

  const filteredPartners = useMemo(() => {
    return FEATURED_PARTNERS.filter((p) => {
      const matchQuery =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.services.some((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchArea =
        selectedArea === "Semua Area Pontianak" ||
        p.location.toLowerCase().includes(selectedArea.toLowerCase());

      const matchCategory =
        selectedCategory === "Semua" ||
        p.services.some((s) => s === selectedCategory);

      return matchQuery && matchArea && matchCategory;
    });
  }, [searchQuery, selectedArea, selectedCategory]);

  const estimatedRange = useMemo(() => {
    if (calcScale === "harian") {
      const days = Math.max(1, Math.min(30, calcAreaSize));
      const min = days * 150000;
      const max = days * 250000;
      return `Rp${min.toLocaleString("id-ID")} – Rp${max.toLocaleString("id-ID")} (estimasi ${days} hari kerja, jasa saja)`;
    }
    const sqm = Math.max(4, calcAreaSize);
    const min = sqm * 2800000;
    const max = sqm * 4500000;
    return `Rp${min.toLocaleString("id-ID")} – Rp${max.toLocaleString("id-ID")} (estimasi ${sqm} m² terima bersih)`;
  }, [calcScale, calcAreaSize]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById("cari-tukang");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendProjectWa = () => {
    const msg = `Halo TukangPontianak, saya ingin pasang proyek / minta estimasi biaya:
- Jenis Pekerjaan: ${calcService}
- Sistem: ${calcScale === "harian" ? "Harian" : "Borongan / Terima Bersih"}
- Perkiraan Ukuran/Durasi: ${calcAreaSize} ${calcScale === "harian" ? "hari" : "m²"}
- Lokasi: ${calcLocation}
- Catatan: ${calcNotes || "-"}

Mohon dibantu carikan mitra tukang terbaik atau penawaran RAB-nya.`;
    window.open(getWaLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      {/* HERO SECTION */}
      <section
        id="beranda"
        className="relative overflow-hidden border-b border-[#073F32]/10 bg-gradient-to-br from-[#F7F6F0] via-[#FFFFFF] to-[#EBF3F0]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:px-8">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#073F32]/15 bg-white px-3.5 py-1.5 text-xs font-bold text-[#073F32] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#FF791C]" />
              Marketplace Jasa Tukang &amp; Renovasi Lokal Pontianak
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#073F32] sm:text-5xl lg:text-[54px]">
              Cari Tukang Terpercaya <br />
              di <span className="text-[#FF791C]">Pontianak</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#073F32]/80 sm:text-lg">
              Renovasi, bangun rumah, dan perbaikan jadi lebih mudah. Pilih
              langsung mitra lokal terverifikasi atau minta tim kami carikan
              tukang terbaik dengan estimasi biaya transparan.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-7 flex flex-col gap-2 rounded-2xl border border-[#073F32]/15 bg-white p-2 shadow-lg shadow-[#073F32]/5 sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 border-b border-[#073F32]/10 px-3 py-2.5 sm:border-b-0 sm:py-2">
                <Wrench className="h-5 w-5 shrink-0 text-[#073F32]/50" />
                <div className="w-full">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#073F32]/50">
                    Mau perbaiki apa?
                  </label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Contoh: renovasi kamar mandi, atap bocor..."
                    className="w-full bg-transparent text-sm font-semibold text-[#073F32] placeholder:font-normal placeholder:text-[#073F32]/40 focus:outline-none"
                  />
                </div>
              </div>

              <div className="hidden h-9 w-px bg-[#073F32]/10 sm:block" />

              <div className="flex items-center gap-2.5 px-3 py-2 sm:w-52">
                <MapPin className="h-5 w-5 shrink-0 text-[#073F32]/50" />
                <div className="w-full">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#073F32]/50">
                    Lokasi
                  </label>
                  <select
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-[#073F32] focus:outline-none"
                  >
                    <option value="Semua Area Pontianak">Semua Pontianak</option>
                    {PONTIANAK_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#e56812]"
              >
                <Search className="h-4 w-4" />
                Cari Tukang
              </button>
            </form>

            {/* Hero Trust Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#073F32]/85">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#073F32]" />
                Mitra lokal
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 text-[#FF791C]" />
                Profil &amp; portofolio
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                Konsultasi mudah via WhatsApp
              </span>
            </div>
          </div>

          {/* Right Visual Card (Hybrid Value Highlight) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-[#073F32]/10 bg-white p-6 shadow-xl shadow-[#073F32]/10">
              <div className="flex items-center justify-between border-b border-[#073F32]/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF791C]">
                    Model Hybrid Fleksibel
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-[#073F32]">
                    2 Cara Mudah Mulai Proyek
                  </h2>
                </div>
                <span className="rounded-full bg-[#073F32]/10 px-3 py-1 text-xs font-bold text-[#073F32]">
                  Gratis Survey
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-[#073F32]/10 bg-[#F7F6F0] p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#073F32] text-sm font-extrabold text-white">
                      1
                    </div>
                    <div>
                      <h3 className="font-bold text-[#073F32]">
                        Pilih Tukang Sendiri (Marketplace)
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#073F32]/75">
                        Bandingkan profil, rating, dan portofolio mitra tukang
                        di Pontianak, lalu hubungi langsung.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#FF791C]/30 bg-[#FFF7F0] p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF791C] text-sm font-extrabold text-white">
                      2
                    </div>
                    <div>
                      <h3 className="font-bold text-[#073F32]">
                        Minta Dicarikan Tukang (Terkelola)
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#073F32]/75">
                        Belum tahu harus pilih siapa? Kirim kebutuhan Anda, tim
                        kami bantu aturkan survey &amp; RAB.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={getWaLink(
                  "Halo TukangPontianak, saya mau konsultasi kebutuhan tukang/renovasi di Pontianak."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#073F32] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#052e24]"
              >
                <MessageCircle className="h-4 w-4 text-[#FF791C]" />
                Chat WhatsApp Sekarang (0896-1932-0345)
              </a>
            </div>
          </div>
        </div>

        {/* 4-Step Value Strip */}
        <div className="border-t border-[#073F32]/10 bg-[#EEF3EF]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 sm:px-6 md:grid-cols-4 lg:px-8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#073F32]">
              <MapPin className="h-5 w-5 shrink-0 text-[#073F32]" />
              <span>Mitra lokal Pontianak</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#073F32]">
              <Award className="h-5 w-5 shrink-0 text-[#073F32]" />
              <span>Lihat portofolio</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#073F32]">
              <Scale className="h-5 w-5 shrink-0 text-[#073F32]" />
              <span>Bandingkan penawaran</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#073F32]">
              <PhoneCall className="h-5 w-5 shrink-0 text-[#073F32]" />
              <span>Hubungi langsung</span>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER UNGGULAN: SIMULATOR 3D DENAH & RAB */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#073F32]/15 bg-gradient-to-r from-[#073F32] to-[#0D5645] p-6 text-white shadow-md sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="inline-block rounded-full bg-[#FF791C] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              Fitur Unggulan Pontianak
            </span>
            <h2 className="mt-2.5 text-xl font-extrabold sm:text-2xl">
              Simulasikan Denah 3D Rumah &amp; Pondasi Gambut (Cerucuk)
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-white/80">
              Lihat bentuk rumah dan pondasi cakar ayam dalam tampilan 3D, atur
              sendiri harga dasar batu, pasir, besi, semen &amp; kayu cerucuk,
              lalu dapatkan rincian RAB otomatis.
            </p>
          </div>
          <Link
            href="/simulator"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#FF791C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#e56812]"
          >
            Coba Simulator 3D
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* KATEGORI LAYANAN */}
      <section id="layanan" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold text-[#073F32] sm:text-3xl">
              Layanan yang sering dicari
            </h2>
            <p className="mt-1 text-sm text-[#073F32]/70">
              Pilih kategori pekerjaan untuk melihat mitra atau estimasi biaya.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllCategories(!showAllCategories)}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#073F32] hover:text-[#FF791C]"
          >
            {showAllCategories
              ? "Tampilkan lebih sedikit"
              : "Lihat semua 10 layanan"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {displayedCategories.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(isSelected ? "Semua" : cat.name);
                  setCalcService(cat.name);
                  document
                    .getElementById("cari-tukang")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group flex flex-col items-center rounded-2xl border p-5 text-center transition ${
                  isSelected
                    ? "border-[#FF791C] bg-[#FFF7F0] shadow-md"
                    : "border-[#073F32]/10 bg-white shadow-xs hover:-translate-y-0.5 hover:border-[#FF791C]/50 hover:shadow-md"
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F6F0] transition group-hover:bg-[#FF791C]/15">
                  <CategoryIcon name={cat.iconName} />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#073F32]">
                  {cat.name}
                </h3>
                <p className="mt-1 text-[11px] font-semibold text-[#FF791C]">
                  {cat.priceEstimate}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* TEMUKAN MITRA PILIHAN (MARKETPLACE) */}
      <section
        id="cari-tukang"
        className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold text-[#073F32] sm:text-3xl">
              Temukan mitra pilihan
            </h2>
            <p className="mt-1 text-sm text-[#073F32]/70">
              Mitra tukang &amp; kontraktor terverifikasi di wilayah Pontianak
              dan Kubu Raya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-xl border border-[#073F32]/15 bg-white px-3 py-2 text-xs font-semibold text-[#073F32] focus:outline-none"
            >
              <option value="Semua">Semua Kategori</option>
              {SERVICE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            {(selectedCategory !== "Semua" ||
              selectedArea !== "Semua Area Pontianak" ||
              searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("Semua");
                  setSelectedArea("Semua Area Pontianak");
                  setSearchQuery("");
                }}
                className="min-h-[44px] rounded-xl bg-[#073F32]/10 px-4 py-2.5 text-xs font-bold text-[#073F32] hover:bg-[#073F32]/20"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {filteredPartners.length === 0 ? (
          <div className="mt-7 rounded-2xl border border-[#073F32]/10 bg-white p-8 text-center">
            <p className="text-base font-bold text-[#073F32]">
              Belum ada mitra yang cocok dengan filter tersebut.
            </p>
            <p className="mt-1 text-sm text-[#073F32]/70">
              Gunakan fitur <strong>Minta Dicarikan Tukang</strong> agar tim
              kami mencarikan mitra yang sesuai di Pontianak.
            </p>
            <a
              href={getWaLink(
                `Halo TukangPontianak, saya mencari tukang untuk "${searchQuery || selectedCategory}" di area "${selectedArea}".`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#FF791C] px-5 py-2.5 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Minta Dicarikan via WhatsApp
            </a>
          </div>
        ) : (
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredPartners.map((partner) => (
              <div
                key={partner.id}
                className="flex flex-col justify-between rounded-2xl border border-[#073F32]/10 bg-white p-5 shadow-xs transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-white ${partner.accentBg}`}
                    >
                      {partner.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-lg font-extrabold text-[#073F32]">
                        {partner.name}
                      </h3>
                      <p className="text-xs font-medium text-[#073F32]/70">
                        {partner.specialty}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-[#073F32]">
                        <Star className="h-3.5 w-3.5 fill-[#FF791C] text-[#FF791C]" />
                        <span>{partner.rating}</span>
                        <span className="font-normal text-[#073F32]/60">
                          ({partner.reviews} ulasan)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {partner.services.map((srv) => (
                      <span
                        key={srv}
                        className="rounded-lg bg-[#F7F6F0] px-2.5 py-1 text-[11px] font-semibold text-[#073F32]"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#073F32]/10 pt-4">
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-1 font-semibold text-[#073F32]/80">
                      <MapPin className="h-3.5 w-3.5 text-[#FF791C]" />
                      {partner.location}
                    </div>
                    <div className="flex items-center gap-1 font-semibold text-[#16A34A]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Profil Terverifikasi
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePartner(partner)}
                    className="min-h-[44px] rounded-xl border border-[#073F32]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#073F32] transition hover:border-[#073F32] hover:bg-[#073F32] hover:text-white"
                  >
                    Lihat Profil
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* KALKULATOR ESTIMASI BIAYA & PASANG PROYEK (HYBRID) */}
      <section
        id="estimasi"
        className="border-y border-[#073F32]/10 bg-white py-14"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F7F6F0] px-3 py-1 text-xs font-bold text-[#073F32]">
              <Calculator className="h-3.5 w-3.5 text-[#FF791C]" />
              Estimasi Biaya &amp; Pasang Proyek
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-[#073F32] sm:text-3xl">
              Hitung Perkiraan Biaya Renovasi Anda
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#073F32]/75">
              Dapatkan gambaran biaya awal sebelum memulai pekerjaan. Anda bisa
              memilih sistem <strong>Harian</strong> untuk perbaikan ringan atau{" "}
              <strong>Borongan (RAB)</strong> untuk renovasi &amp; bangun rumah.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl bg-[#F7F6F0] p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#073F32]" />
                <div>
                  <p className="text-sm font-bold text-[#073F32]">
                    Survei Lokasi Gratis
                  </p>
                  <p className="text-xs text-[#073F32]/70">
                    Tim atau mitra kami siap datang mengecek kondisi di area
                    Pontianak &amp; Kubu Raya.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#073F32]" />
                <div>
                  <p className="text-sm font-bold text-[#073F32]">
                    Bandingkan Penawaran Mitra
                  </p>
                  <p className="text-xs text-[#073F32]/70">
                    Kirim detail kebutuhan sekali saja, dapatkan rekomendasi
                    mitra terbaik yang siap mengerjakan.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#073F32]/15 bg-[#F7F6F0] p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#073F32]">
                    Jenis Pekerjaan
                  </label>
                  <select
                    value={calcService}
                    onChange={(e) => setCalcService(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#073F32]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#073F32] focus:outline-none"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#073F32]">
                    Lokasi Proyek
                  </label>
                  <select
                    value={calcLocation}
                    onChange={(e) => setCalcLocation(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#073F32]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#073F32] focus:outline-none"
                  >
                    {PONTIANAK_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#073F32]">
                    Sistem Pengerjaan
                  </label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCalcScale("borongan")}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        calcScale === "borongan"
                          ? "border-[#073F32] bg-[#073F32] text-white"
                          : "border-[#073F32]/15 bg-white text-[#073F32]"
                      }`}
                    >
                      Borongan (m²)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcScale("harian")}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        calcScale === "harian"
                          ? "border-[#073F32] bg-[#073F32] text-white"
                          : "border-[#073F32]/15 bg-white text-[#073F32]"
                      }`}
                    >
                      Harian (Per Hari)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#073F32]">
                    {calcScale === "harian"
                      ? "Perkiraan Jumlah Hari"
                      : "Perkiraan Luas Area (m²)"}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={calcAreaSize}
                    onChange={(e) =>
                      setCalcAreaSize(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#073F32]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#073F32] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-bold text-[#073F32]">
                  Catatan Kebutuhan (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={calcNotes}
                  onChange={(e) => setCalcNotes(e.target.value)}
                  placeholder="Contoh: Mau renovasi dapur ukuran 3x4m, ganti keramik dan pasang meja granit..."
                  className="mt-1.5 w-full rounded-xl border border-[#073F32]/15 bg-white px-3.5 py-2.5 text-sm text-[#073F32] placeholder:text-[#073F32]/40 focus:outline-none"
                />
              </div>

              <div className="mt-5 rounded-2xl border border-[#073F32]/15 bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#073F32]/60">
                  Perkiraan Estimasi Biaya
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#FF791C]">
                  {estimatedRange}
                </p>
              </div>

              <button
                type="button"
                onClick={handleSendProjectWa}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#e56812]"
              >
                <MessageCircle className="h-4 w-4" />
                Kirim Proyek &amp; Minta Penawaran via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INSPIRASI & PORTOFOLIO */}
      <section
        id="inspirasi"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold text-[#073F32] sm:text-3xl">
              Inspirasi &amp; Portofolio Pontianak
            </h2>
            <p className="mt-1 text-sm text-[#073F32]/70">
              Referensi proyek renovasi dan perbaikan yang dikerjakan mitra
              lokal kami.
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {INSPIRATIONS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#073F32]/10 bg-white p-5 shadow-xs"
            >
              <span className="inline-block rounded-lg bg-[#F7F6F0] px-2.5 py-1 text-[11px] font-bold text-[#073F32]">
                {item.category}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-[#073F32]">
                {item.title}
              </h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#073F32]/70">
                <MapPin className="h-3.5 w-3.5 text-[#FF791C]" />
                {item.location}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[#073F32]/10 pt-3 text-xs font-bold">
                <span className="flex items-center gap-1 text-[#073F32]/75">
                  <Clock className="h-3.5 w-3.5" />
                  {item.duration}
                </span>
                <span className="text-[#FF791C]">{item.budget}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTOFOLIO PEKERJAAN HIGHLIGHT (SPOILER) */}
      <section
        id="portofolio"
        className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-[#073F32]/15 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
                <Box className="h-3.5 w-3.5" />
                Highlight Portofolio &amp; Desain 3D
              </span>
              <h2 className="mt-2 text-xl font-extrabold text-[#073F32] sm:text-2xl">
                Portofolio Pekerjaan Kami
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#073F32]/75">
                Contoh konsep desain interior &amp; model 3D interaktif yang
                bisa langsung Anda putar sebelum pengerjaan di Pontianak.
              </p>
            </div>
            <Link
              href="/portofolio"
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-4 py-2 text-sm font-bold text-[#073F32] transition hover:bg-[#073F32] hover:text-white"
            >
              Lihat Semua Portofolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {PORTFOLIO_PROJECTS.slice(0, 1).map((project) => (
            <div key={project.slug} className="mt-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.photos.map((photo) => (
                  <Link
                    key={photo.src}
                    href={`/portofolio#${project.slug}`}
                    className="group overflow-hidden rounded-2xl border border-[#073F32]/10 bg-[#F7F6F0]"
                  >
                    <div className="aspect-[3/2] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl bg-[#F7F6F0] p-4 sm:flex-row sm:items-center sm:p-5">
                <div>
                  <p className="text-sm font-extrabold text-[#073F32] sm:text-base">
                    {project.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#073F32]/75 sm:text-sm">
                    {project.location} · {project.size} ·{" "}
                    <strong className="text-[#FF791C]">{project.budget}</strong>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.model3dUrl && (
                    <a
                      href={project.model3dUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#073F32] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#0b5443] sm:text-sm"
                    >
                      <Box className="h-4 w-4 text-[#FF791C]" />
                      Buka Model 3D
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>
                  )}
                  <Link
                    href={`/portofolio#${project.slug}`}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#FF791C] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#e56812] sm:text-sm"
                  >
                    Detail Proyek
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEMEN PONTIANAK AUTHORITY BANNER */}
      <section className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#073F32]/15 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
                Pengiriman Pontianak &amp; Kubu Raya
              </span>
              <h2 className="mt-2 text-xl font-extrabold text-[#073F32] sm:text-2xl">
                Jual &amp; Pre-Order Semen Pontianak (Conch, Rajawali &amp; Tiga
                Roda)
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#073F32]/75">
                Melayani eceran maupun partai proyek &amp; toko bangunan.{" "}
                <strong>Semen Conch PCC 50 kg (Rp 101.000/sak)</strong>, serta
                info stok harian Semen Rajawali dan Semen Tiga Roda.
              </p>
            </div>
            <Link
              href="/preorder-semen"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#e56812]"
            >
              Pre-Order Semen Conch
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/material/harga-semen-conch-pontianak"
              className="rounded-xl bg-[#F7F6F0] px-3.5 py-2 text-xs font-bold text-[#073F32] transition hover:bg-[#073F32] hover:text-white"
            >
              Semen Conch 50 kg
            </Link>
            <Link
              href="/material/harga-semen-rajawali-pontianak"
              className="rounded-xl bg-[#F7F6F0] px-3.5 py-2 text-xs font-bold text-[#073F32] transition hover:bg-[#073F32] hover:text-white"
            >
              Semen Rajawali Pontianak
            </Link>
            <Link
              href="/material/harga-semen-tiga-roda-pontianak"
              className="rounded-xl bg-[#F7F6F0] px-3.5 py-2 text-xs font-bold text-[#073F32] transition hover:bg-[#073F32] hover:text-white"
            >
              Semen Tiga Roda Pontianak
            </Link>
            <Link
              href="/material/harga-semen-pontianak-2027"
              className="rounded-xl bg-[#F7F6F0] px-3.5 py-2 text-xs font-bold text-[#073F32] transition hover:bg-[#073F32] hover:text-white"
            >
              Harga Semen 2027
            </Link>
            <Link
              href="/material/supplier-semen-conch-pontianak"
              className="rounded-xl bg-[#F7F6F0] px-3.5 py-2 text-xs font-bold text-[#073F32] transition hover:bg-[#073F32] hover:text-white"
            >
              Supplier Proyek / TB
            </Link>
            <Link
              href="/material/hitung-kebutuhan-semen-cor-dan-rumah"
              className="rounded-xl bg-[#F7F6F0] px-3.5 py-2 text-xs font-bold text-[#073F32] transition hover:bg-[#073F32] hover:text-white"
            >
              Cara Hitung Sak Semen
            </Link>
          </div>
        </div>
      </section>

      {/* BANNER DAFTAR MITRA */}
      <section
        id="daftar-mitra"
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#073F32] to-[#0E5A48] p-8 text-white shadow-lg sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF791C]">
              Untuk Tukang &amp; Kontraktor Lokal
            </p>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Punya keahlian? Bergabung sebagai mitra TukangPontianak
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/80">
              Dapatkan proyek renovasi dan perbaikan rumah di Pontianak &amp;
              Kubu Raya langsung ke WhatsApp Anda.
            </p>
          </div>
          <a
            href={getWaLink(
              "Halo Admin TukangPontianak, saya tukang/kontraktor dan ingin mendaftar menjadi mitra."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#FF791C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#e56812]"
          >
            Daftar Mitra
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#073F32]/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-5">
            <span className="text-xl font-extrabold text-[#073F32]">
              Tukang<span className="text-[#FF791C]">Pontianak</span>
            </span>
            <p className="mt-2 max-w-md text-sm text-[#073F32]/70">
              Marketplace jasa tukang bangunan, bangun rumah, bangun ruko, dan
              kontraktor renovasi terpercaya wilayah Pontianak, Kubu Raya, &amp;
              Kalimantan Barat.
            </p>
            <div className="mt-3 space-y-1 text-xs text-[#073F32]/85">
              <p className="font-bold">WhatsApp: {BUSINESS_INFO.phoneDisplay}</p>
              <p className="leading-relaxed">
                <strong>Alamat:</strong> {BUSINESS_INFO.fullAddress}
              </p>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#FF791C] hover:underline"
              >
                Lihat Titik Lokasi di Google Maps <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#073F32]/15">
              <iframe
                title="Google Maps Tukang Bangunan Pontianak"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="h-40 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#073F32]/60">
              Area Layanan Kalbar
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs font-semibold text-[#073F32]/80">
              {SEO_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/area/${area.slug}`}
                    className="hover:text-[#FF791C]"
                  >
                    Jasa Tukang {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#073F32]/60">
              Layanan Populer &amp; Simulator
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs font-semibold text-[#073F32]/80">
              <li>
                <Link
                  href="/simulator"
                  className="font-bold text-[#FF791C] hover:underline"
                >
                  Simulator Denah 3D &amp; RAB Rumah
                </Link>
              </li>
              <li>
                <Link
                  href="/material"
                  className="font-bold text-[#073F32] hover:text-[#FF791C]"
                >
                  Harga &amp; Pesan Bahan Bangunan
                </Link>
              </li>
              {SEO_SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/layanan/${srv.slug}`}
                    className="hover:text-[#FF791C]"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-[#073F32]/10 py-4 text-center text-xs text-[#073F32]/60">
          © 2026 TukangPontianak (tukangpontianak.biz.id).
          Seluruh hak cipta dilindungi.
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={getWaLink(
          "Halo TukangPontianak, saya ingin konsultasi jasa tukang / renovasi rumah."
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#15803d]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Chat WhatsApp</span>
      </a>

      {/* MODAL DETAIL PROFIL MITRA */}
      {activePartner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-extrabold text-white ${activePartner.accentBg}`}
                >
                  {activePartner.initials}
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#073F32]">
                    {activePartner.name}
                  </h3>
                  <p className="text-xs font-medium text-[#073F32]/70">
                    {activePartner.specialty}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePartner(null)}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl p-2 text-[#073F32]/60 hover:bg-[#F7F6F0]"
                aria-label="Tutup profil mitra"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-[#F7F6F0] p-4 text-center">
              <div>
                <p className="text-lg font-extrabold text-[#073F32]">
                  {activePartner.rating}★
                </p>
                <p className="text-[11px] text-[#073F32]/70">
                  {activePartner.reviews} ulasan
                </p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-[#073F32]">
                  {activePartner.completedProjects}+
                </p>
                <p className="text-[11px] text-[#073F32]/70">Proyek selesai</p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-[#073F32]">
                  {activePartner.experience}
                </p>
                <p className="text-[11px] text-[#073F32]/70">Pengalaman</p>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm text-[#073F32]/85">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin className="h-4 w-4 text-[#FF791C]" />
                Area utama: {activePartner.location}
              </p>
              <p className="flex items-center gap-2 font-semibold">
                <Briefcase className="h-4 w-4 text-[#073F32]" />
                Layanan: {activePartner.services.join(", ")}
              </p>
              <p className="flex items-center gap-2 font-semibold text-[#16A34A]">
                <CheckCircle2 className="h-4 w-4" />
                Identitas &amp; portofolio terverifikasi TukangPontianak
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={getWaLink(
                  `Halo TukangPontianak, saya tertarik dengan mitra "${activePartner.name}" (${activePartner.specialty}) di area ${activePartner.location}. Mohon info jadwal survey.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#e56812]"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
