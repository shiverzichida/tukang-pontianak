"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Save,
  RotateCcw,
  Info,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import {
  DEFAULT_MATERIAL_PRICES,
  MATERIAL_PRICE_META,
  type MaterialPrices,
} from "@/lib/simulatorData";

export default function AdminClient() {
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [prices, setPrices] = useState<MaterialPrices>(DEFAULT_MATERIAL_PRICES);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/me", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : { authenticated: false }
      ),
      fetch("/api/prices", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : null
      ),
    ])
      .then(([me, loadedPrices]) => {
        if (me?.authenticated) setIsAdmin(true);
        if (loadedPrices) setPrices((prev) => ({ ...prev, ...loadedPrices }));
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        setIsAdmin(true);
        setUsername("");
        setPassword("");
      } else {
        const err = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        setLoginError(err?.error || "Username atau password salah.");
      }
    } catch {
      setLoginError("Gagal terhubung ke server.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setIsAdmin(false);
    setNotice("");
  };

  const updatePrice = (key: keyof MaterialPrices, value: number) => {
    const safeVal = Math.max(0, Math.round(value) || 0);
    setPrices((prev) => ({ ...prev, [key]: safeVal }));
  };

  const savePrices = async () => {
    setSaving(true);
    setNotice("");
    try {
      const res = await fetch("/api/prices", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prices),
      });
      if (res.ok) {
        const updated = (await res.json()) as MaterialPrices;
        setPrices(updated);
        setNotice("Harga berhasil disimpan untuk semua pengunjung ✓");
        setTimeout(() => setNotice(""), 3500);
      } else {
        setNotice("Gagal menyimpan: silakan login ulang.");
      }
    } catch {
      setNotice("Terjadi kesalahan jaringan.");
    } finally {
      setSaving(false);
    }
  };

  const resetPrices = async () => {
    setSaving(true);
    setNotice("");
    try {
      const res = await fetch("/api/prices", { method: "DELETE" });
      if (res.ok) {
        const reset = (await res.json()) as MaterialPrices;
        setPrices(reset);
        setNotice("Harga dikembalikan ke standar default Pontianak ✓");
        setTimeout(() => setNotice(""), 3500);
      }
    } finally {
      setSaving(false);
    }
  };

  const priceGroups: {
    id: "pondasi" | "beton" | "dinding_atap" | "upah";
    title: string;
    desc: string;
  }[] = [
    {
      id: "upah",
      title: "1. Tarif Upah Jasa Tukang per m²",
      desc: "Default: Rp900.000/m² untuk bangunan 1 lantai dan Rp1.200.000/m² untuk 2 lantai.",
    },
    {
      id: "pondasi",
      title: "2. Bahan Pondasi & Tanah Gambut Pontianak",
      desc: "Harga dasar kayu cerucuk dan tanah timbun/pasir urug.",
    },
    {
      id: "beton",
      title: "3. Bahan Cor Beton, Besi & Bekisting",
      desc: "Batu split, pasir, semen, besi beton, kawat bendrat & papan mal.",
    },
    {
      id: "dinding_atap",
      title: "4. Bahan Dinding & Rangka Atap",
      desc: "Batako / bata ringan (hebel) serta rangka baja ringan & penutup atap.",
    },
  ];

  if (checking) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F7F6F0] px-4">
        <p className="text-sm font-bold text-[#073F32]">
          Memeriksa sesi admin...
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center bg-[#F7F6F0] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#073F32]/15 bg-white p-7 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#073F32] text-white">
              <Lock className="h-5 w-5 text-[#FF791C]" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#073F32]">
                Admin TukangPontianak
              </h1>
              <p className="text-xs text-[#073F32]/70">
                Masuk untuk mengatur harga bahan &amp; upah jasa tukang
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#073F32]">
                Username Admin
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3.5 text-sm font-semibold text-[#073F32] focus:border-[#073F32] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#073F32]">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3.5 text-sm font-semibold text-[#073F32] focus:border-[#073F32] focus:outline-none"
              />
            </div>

            {loginError && (
              <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-600">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="min-h-[44px] w-full rounded-xl bg-[#FF791C] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#e56812] disabled:opacity-60"
            >
              {loginLoading ? "Memeriksa..." : "Masuk ke Dashboard Admin"}
            </button>
          </form>

          <div className="mt-5 border-t border-[#073F32]/10 pt-4 text-center">
            <Link
              href="/simulator"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#073F32]/75 hover:text-[#073F32]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Simulator 3D
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F0] pb-16">
      <section className="border-b border-[#073F32]/10 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EF] px-3 py-1 text-xs font-bold text-[#073F32]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
              Panel Admin Terautentikasi
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-[#073F32]">
              Pengaturan Harga Bahan &amp; Jasa Tukang Pontianak
            </h1>
            <p className="mt-1 text-sm text-[#073F32]/70">
              Semua perubahan yang disimpan di sini akan langsung berlaku untuk
              perhitungan Simulator 3D &amp; RAB bagi seluruh pengunjung.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/simulator"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-white px-4 py-2 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0]"
            >
              <ArrowLeft className="h-4 w-4" />
              Lihat Simulator 3D
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <LogOut className="h-4 w-4" />
              Keluar Admin
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-6 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#073F32]/10 pb-5">
            <div>
              {notice ? (
                <span className="rounded-xl bg-[#16A34A]/15 px-3.5 py-2 text-xs font-bold text-[#16A34A]">
                  {notice}
                </span>
              ) : (
                <span className="text-xs font-semibold text-[#073F32]/65">
                  Edit nominal lalu klik &ldquo;Simpan Harga ke Server&rdquo;.
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={resetPrices}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-4 py-2 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white disabled:opacity-60"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Default
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={savePrices}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#FF791C] px-5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#e56812] disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {saving ? "Menyimpan..." : "Simpan Harga ke Server"}
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-8">
            {priceGroups.map((group) => {
              const groupItems = MATERIAL_PRICE_META.filter(
                (m) => m.group === group.id
              );
              return (
                <div key={group.id}>
                  <h2 className="text-base font-extrabold text-[#073F32]">
                    {group.title}
                  </h2>
                  <p className="text-xs text-[#073F32]/65">{group.desc}</p>

                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    {groupItems.map((meta) => (
                      <div
                        key={meta.key}
                        className="rounded-2xl border border-[#073F32]/15 bg-[#F7F6F0] p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <label
                            htmlFor={`admin-price-${meta.key}`}
                            className="text-sm font-bold text-[#073F32]"
                          >
                            {meta.label}
                          </label>
                          <span className="shrink-0 rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-[#FF791C]">
                            {meta.unit}
                          </span>
                        </div>
                        <p className="mt-1 flex items-start gap-1 text-[11px] text-[#073F32]/65">
                          <Info className="mt-0.5 h-3 w-3 shrink-0" />
                          {meta.hint}
                        </p>
                        <div className="mt-2.5 flex items-center rounded-xl border border-[#073F32]/20 bg-white px-3">
                          <span className="text-sm font-bold text-[#073F32]/60">
                            Rp
                          </span>
                          <input
                            id={`admin-price-${meta.key}`}
                            type="text"
                            inputMode="numeric"
                            value={prices[meta.key].toLocaleString("id-ID")}
                            onChange={(e) => {
                              const raw = e.target.value.replace(/\D/g, "");
                              updatePrice(meta.key, raw ? Number(raw) : 0);
                            }}
                            className="min-h-[44px] w-full bg-transparent px-2 text-sm font-extrabold text-[#073F32] focus:outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
