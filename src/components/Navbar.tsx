"use client";

import { useState } from "react";
import Link from "next/link";
import { Home, Wrench, Menu, X, User } from "lucide-react";
import { getWaLink } from "@/lib/data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Beranda", href: "/#beranda" },
    { label: "Cari Tukang", href: "/#cari-tukang" },
    { label: "Jasa Renovasi", href: "/#layanan" },
    { label: "Portofolio", href: "/portofolio" },
    { label: "Bahan Bangunan", href: "/material" },
    { label: "Simulator 3D", href: "/simulator" },
    { label: "Untuk Mitra", href: "/#daftar-mitra" },
  ];

  const mitraWaLink = getWaLink(
    "Halo Admin TukangPontianak, saya ingin mendaftar sebagai mitra tukang/kontraktor di Pontianak."
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#073F32]/10 bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#073F32] text-white shadow-sm">
            <Home className="h-5 w-5" />
            <Wrench className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-[#FF791C] p-0.5 text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#073F32]">
            Tukang<span className="text-[#FF791C]">Pontianak</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#073F32]/80 transition hover:text-[#FF791C]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={getWaLink(
              "Halo TukangPontianak, saya ingin masuk / konsultasi terkait proyek rumah saya."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-[#073F32] transition hover:bg-[#F7F6F0]"
          >
            <User className="h-4 w-4" />
            Masuk
          </a>
          <a
            href={mitraWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-[#FF791C] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#e56812]"
          >
            Daftar Jadi Mitra
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#073F32] hover:bg-[#F7F6F0] lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#073F32]/10 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#073F32] hover:bg-[#F7F6F0]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#073F32]/10 pt-3">
              <a
                href={mitraWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#FF791C] px-4 py-2.5 text-sm font-bold text-white"
              >
                Daftar Jadi Mitra
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
