import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  Ruler,
  Wallet,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolioData";
import { getWaLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portofolio Pekerjaan & Desain 3D | TukangPontianak",
  description:
    "Kumpulan portofolio desain interior, renovasi rumah, salon, kantor, dan model 3D interaktif yang siap dikerjakan di Kota Pontianak.",
};

export default function PortofolioPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F0]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#073F32]/75 transition hover:text-[#FF791C]"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF791C]">
              Portofolio Pekerjaan
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#073F32] sm:text-4xl">
              Desain Interior &amp; Proyek Pontianak
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#073F32]/75 sm:text-base">
              Dokumentasi konsep, foto realistis, denah 2D berskala, serta model
              3D interaktif yang dapat langsung Anda putar &amp; telusuri.
            </p>
          </div>
          <a
            href={getWaLink(
              "Halo TukangPontianak, saya tertarik konsultasi desain interior / renovasi seperti portofolio di website."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#e56812]"
          >
            Konsultasi Proyek Anda
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="space-y-10">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.slug}
              id={project.slug}
              className="overflow-hidden rounded-3xl border border-[#073F32]/12 bg-white shadow-sm"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#073F32]/8 px-3 py-1 text-xs font-semibold text-[#073F32]">
                    {project.status}
                  </span>
                </div>

                <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <h2 className="text-2xl font-extrabold text-[#073F32] sm:text-3xl">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[#073F32]/70">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#073F32]/80">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 lg:shrink-0 lg:flex-col lg:items-stretch">
                    {project.model3dUrl && (
                      <a
                        href={project.model3dUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#073F32] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#0b5443]"
                      >
                        <Box className="h-4 w-4 text-[#FF791C]" />
                        Buka Model 3D Interaktif
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                      </a>
                    )}
                    {project.denahUrl && (
                      <a
                        href={project.denahUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-5 py-2.5 text-sm font-bold text-[#073F32] transition hover:border-[#073F32]/40 hover:bg-[#eeece3]"
                      >
                        <FileText className="h-4 w-4" />
                        Lihat Denah 2D
                      </a>
                    )}
                  </div>
                </div>

                {/* Specs strip */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="flex items-center gap-3 rounded-2xl bg-[#F7F6F0] px-4 py-3">
                    <MapPin className="h-5 w-5 shrink-0 text-[#FF791C]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#073F32]/60">
                        Lokasi
                      </p>
                      <p className="text-sm font-bold text-[#073F32]">
                        {project.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-[#F7F6F0] px-4 py-3">
                    <Ruler className="h-5 w-5 shrink-0 text-[#FF791C]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#073F32]/60">
                        Ukuran Area
                      </p>
                      <p className="text-sm font-bold text-[#073F32]">
                        {project.size}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-[#F7F6F0] px-4 py-3">
                    <Wallet className="h-5 w-5 shrink-0 text-[#FF791C]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#073F32]/60">
                        Estimasi Bujet
                      </p>
                      <p className="text-sm font-bold text-[#073F32]">
                        {project.budget}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3-photo HD gallery */}
                <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {project.photos.map((photo) => (
                    <figure
                      key={photo.src}
                      className="group overflow-hidden rounded-2xl border border-[#073F32]/10 bg-[#F7F6F0]"
                    >
                      <a href={photo.src} target="_blank" rel="noopener noreferrer">
                        <div className="aspect-[3/2] overflow-hidden bg-[#eae8e1]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        </div>
                      </a>
                      <figcaption className="p-3.5 text-xs leading-relaxed text-[#073F32]/80">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>

                {/* Highlights */}
                <div className="mt-7 rounded-2xl border border-[#073F32]/10 bg-[#F7F6F0]/70 p-5">
                  <h3 className="text-sm font-extrabold text-[#073F32]">
                    Spesifikasi &amp; Material Utama (Standar Pontianak)
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#073F32]/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#073F32]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer CTA */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#073F32]/10 pt-5">
                  <p className="text-xs text-[#073F32]/65">
                    *Belum termasuk unit AC, bed eyelash, dan kursi salon.
                  </p>
                  <a
                    href={getWaLink(
                      `Halo TukangPontianak, saya tertarik dengan konsep & estimasi seperti portofolio "${project.title}".`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF791C] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#e56812]"
                  >
                    Tanya Estimasi Serupa
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
