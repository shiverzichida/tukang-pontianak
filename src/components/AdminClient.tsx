"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Save,
  RotateCcw,
  Info,
  ArrowLeft,
  ShieldCheck,
  Package,
  Sliders,
  Plus,
  Pencil,
  Trash2,
  Upload,
  Search,
  X,
  ExternalLink,
  FileText,
} from "lucide-react";
import AdminInvoicesTab from "@/components/AdminInvoicesTab";
import type { Invoice } from "@/lib/invoiceTypes";
import {
  DEFAULT_MATERIAL_PRICES,
  MATERIAL_PRICE_META,
  formatRupiah,
  type MaterialPrices,
} from "@/lib/simulatorData";
import {
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  type MaterialProduct,
  type ProductCategory,
  type ProductStatus,
  type ProductVariant,
} from "@/lib/productTypes";

interface ProductFormState {
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  status: ProductStatus;
  description: string;
  imageUrl: string;
  featured: boolean;
  variants: ProductVariant[];
}

const EMPTY_FORM: ProductFormState = {
  name: "",
  category: "Beton & Besi",
  price: 0,
  unit: "sak",
  status: "Tersedia",
  description: "",
  imageUrl: "",
  featured: false,
  variants: [],
};

type AdminTab = "products" | "simulator" | "invoices";

export default function AdminClient({
  initialTab = "products",
}: {
  initialTab?: AdminTab;
}) {
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminTab, setAdminTab] = useState<AdminTab>(initialTab);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Simulator base prices state
  const [prices, setPrices] = useState<MaterialPrices>(DEFAULT_MATERIAL_PRICES);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  // Products CRUD state
  const [products, setProducts] = useState<MaterialProduct[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [prodSearch, setProdSearch] = useState("");
  const [prodNotice, setProdNotice] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormState>(EMPTY_FORM);
  const [submittingProd, setSubmittingProd] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/me", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : { authenticated: false }
      ),
      fetch("/api/prices", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch("/api/products", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : null
      ),
    ])
      .then(([me, loadedPrices, loadedProducts]) => {
        if (me?.authenticated) setIsAdmin(true);
        if (loadedPrices) setPrices((prev) => ({ ...prev, ...loadedPrices }));
        if (Array.isArray(loadedProducts)) setProducts(loadedProducts);
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    fetch("/api/invoices", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((loaded) => {
        if (active && Array.isArray(loaded)) setInvoices(loaded);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [products, prodSearch]);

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
    setInvoices([]);
    setNotice("");
    setProdNotice("");
  };

  // --- CRUD Handlers ---
  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (prod: MaterialProduct) => {
    setEditingId(prod.id);
    setForm({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      unit: prod.unit,
      status: prod.status,
      description: prod.description,
      imageUrl: prod.imageUrl,
      featured: prod.featured,
      variants: prod.variants ? prod.variants.map((v) => ({ ...v })) : [],
    });
    setModalOpen(true);
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = (await res.json().catch(() => null)) as {
        url?: string;
        error?: string;
      } | null;
      if (res.ok && data?.url) {
        setForm((prev) => ({ ...prev, imageUrl: data.url || "" }));
      } else {
        setProdNotice(data?.error || "Gagal unggah foto.");
      }
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingProd(true);
    setProdNotice("");
    try {
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const saved = (await res.json()) as MaterialProduct;
        if (editingId) {
          setProducts((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
          setProdNotice("Produk berhasil diperbarui ✓");
        } else {
          setProducts((prev) => [saved, ...prev]);
          setProdNotice("Produk baru berhasil ditambahkan ✓");
        }
        setModalOpen(false);
        setTimeout(() => setProdNotice(""), 3000);
      } else {
        const err = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        setProdNotice(err?.error || "Gagal menyimpan produk.");
      }
    } finally {
      setSubmittingProd(false);
    }
  };

  const handleDeleteProduct = async (prod: MaterialProduct) => {
    if (!window.confirm(`Hapus produk "${prod.name}"?`)) return;
    const res = await fetch(`/api/products/${prod.id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== prod.id));
      setProdNotice("Produk berhasil dihapus ✓");
      setTimeout(() => setProdNotice(""), 3000);
    }
  };

  // --- Simulator Price Handlers ---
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
                Masuk untuk kelola katalog produk bahan &amp; harga simulator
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
              href="/material"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#073F32]/75 hover:text-[#073F32]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Katalog Bahan
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F0] pb-16">
      {/* Header */}
      <section className="border-b border-[#073F32]/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EF] px-3 py-1 text-xs font-bold text-[#073F32]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
              Panel Admin Terautentikasi
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-[#073F32]">
              Dashboard Admin TukangPontianak
            </h1>
            <p className="mt-1 text-sm text-[#073F32]/70">
              Kelola katalog barang bangunan (`/material`), harga dasar
              simulator 3D (`/simulator`), dan buat invoice PDF.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/material"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-white px-4 py-2 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Lihat Katalog
            </Link>
            <Link
              href="/simulator"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-white px-4 py-2 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Simulator 3D
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          </div>
        </div>

        {/* Admin Tabs */}
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 pb-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setAdminTab("products")}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              adminTab === "products"
                ? "bg-[#073F32] text-white shadow-xs"
                : "border border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32]"
            }`}
          >
            <Package className="h-4 w-4" />
            Kelola Produk Material ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setAdminTab("invoices")}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              adminTab === "invoices"
                ? "bg-[#073F32] text-white shadow-xs"
                : "border border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32]"
            }`}
          >
            <FileText className="h-4 w-4" />
            Kelola &amp; Buat Invoice ({invoices.length})
          </button>
          <button
            type="button"
            onClick={() => setAdminTab("simulator")}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              adminTab === "simulator"
                ? "bg-[#073F32] text-white shadow-xs"
                : "border border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32]"
            }`}
          >
            <Sliders className="h-4 w-4" />
            Harga Dasar Simulator 3D &amp; Upah
          </button>
        </div>
      </section>

      {adminTab === "invoices" ? (
        <AdminInvoicesTab
          invoices={invoices}
          setInvoices={setInvoices}
          products={products}
        />
      ) : adminTab === "products" ? (
        <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#073F32]/10 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex flex-col justify-between gap-4 border-b border-[#073F32]/10 pb-5 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:max-w-sm">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#073F32]/45" />
                <input
                  type="text"
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  placeholder="Cari nama produk atau kategori..."
                  className="min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] pl-10 pr-3.5 text-sm font-semibold text-[#073F32] focus:border-[#073F32] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {prodNotice && (
                  <span className="rounded-xl bg-[#16A34A]/15 px-3 py-2 text-xs font-bold text-[#16A34A]">
                    {prodNotice}
                  </span>
                )}
                <button
                  type="button"
                  onClick={openCreateModal}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF791C] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#e56812]"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Produk Baru
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#073F32]/15 bg-[#F7F6F0] p-4"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      {prod.imageUrl ? (
                        <img
                          src={prod.imageUrl}
                          alt={prod.name}
                          className="h-16 w-16 shrink-0 rounded-xl border border-[#073F32]/10 bg-white object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#073F32]/10 bg-white text-[#073F32]/40">
                          <Package className="h-7 w-7" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-[#073F32]">
                            {prod.category}
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                              prod.status === "Tersedia"
                                ? "bg-[#16A34A]/15 text-[#16A34A]"
                                : prod.status === "Pre-Order"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-red-100 text-red-700"
                            }`}
                          >
                            {prod.status}
                          </span>
                        </div>
                        <h3 className="mt-1 line-clamp-2 text-sm font-extrabold text-[#073F32]">
                          {prod.name}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-3 text-lg font-extrabold text-[#FF791C]">
                      {formatRupiah(prod.price)}{" "}
                      <span className="text-xs font-bold text-[#073F32]/65">
                        / {prod.unit}
                      </span>
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#073F32]/75">
                      {prod.description || "Tidak ada deskripsi."}
                    </p>
                  </div>

                  <div className="mt-4 flex gap-2 border-t border-[#073F32]/10 pt-3">
                    <button
                      type="button"
                      onClick={() => openEditModal(prod)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-white px-3 py-2 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(prod)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* TAB: HARGA DASAR SIMULATOR 3D & UPAH */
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
      )}

      {/* MODAL TAMBAH / EDIT PRODUK */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#073F32]/10 pb-3">
              <h2 className="text-lg font-extrabold text-[#073F32]">
                {editingId ? "Edit Produk Material" : "Tambah Produk Material Baru"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#073F32]/60 hover:bg-[#F7F6F0]"
                aria-label="Tutup form"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#073F32]">
                  Nama Barang / Material *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Contoh: Semen Tiga Roda 50kg"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3.5 text-sm font-semibold text-[#073F32] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#073F32]">
                    Kategori
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value as ProductCategory,
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3 text-sm font-semibold text-[#073F32] focus:outline-none"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#073F32]">
                    Status Stok
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value as ProductStatus,
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3 text-sm font-semibold text-[#073F32] focus:outline-none"
                  >
                    {PRODUCT_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#073F32]">
                    Harga (Rp) *
                  </label>
                  <div className="mt-1 flex items-center rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3">
                    <span className="text-xs font-bold text-[#073F32]/60">
                      Rp
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      value={form.price.toLocaleString("id-ID")}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setForm((prev) => ({
                          ...prev,
                          price: raw ? Number(raw) : 0,
                        }));
                      }}
                      className="min-h-[44px] w-full bg-transparent px-2 text-sm font-extrabold text-[#073F32] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#073F32]">
                    Satuan *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.unit}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, unit: e.target.value }))
                    }
                    placeholder="sak / batang / m³ / rit"
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3.5 text-sm font-semibold text-[#073F32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#073F32]">
                  Foto Produk (Upload atau Tempel URL)
                </label>
                <div className="mt-1 flex flex-col gap-2 sm:flex-row">
                  <label className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-4 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white">
                    <Upload className="h-4 w-4" />
                    {uploadingImg ? "Mengunggah..." : "Upload Foto"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleUploadImage}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={form.imageUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                    }
                    placeholder="Atau paste URL gambar..."
                    className="min-h-[44px] flex-1 rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3 text-xs text-[#073F32] focus:outline-none"
                  />
                </div>
                {form.imageUrl && (
                  <img
                    src={form.imageUrl}
                    alt="Preview"
                    className="mt-2 h-24 w-36 rounded-xl border border-[#073F32]/15 object-cover"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#073F32]">
                  Deskripsi Singkat
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Jelaskan spesifikasi, ukuran, dan keunggulan produk..."
                  className="mt-1 w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] p-3 text-sm text-[#073F32] focus:outline-none"
                />
              </div>

              <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-xs font-bold text-[#073F32]">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, featured: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#FF791C]"
                />
                Tampilkan sebagai Produk Unggulan (di urutan atas)
              </label>

              {/* VARIAN PRODUK */}
              <div className="rounded-2xl border border-[#073F32]/15 bg-[#F7F6F0] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#073F32]">
                    Varian Ukuran / Merek ({form.variants.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        variants: [
                          ...prev.variants,
                          {
                            id: `var-${Date.now()}`,
                            label: "",
                            spec: "",
                            price: prev.price || 0,
                          },
                        ],
                      }))
                    }
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#073F32] px-2.5 py-1 text-[11px] font-bold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Tambah Varian
                  </button>
                </div>

                {form.variants.length > 0 && (
                  <div className="mt-3 space-y-2.5">
                    {form.variants.map((v, idx) => (
                      <div
                        key={v.id}
                        className="grid grid-cols-12 items-center gap-2 rounded-xl bg-white p-2"
                      >
                        <input
                          type="text"
                          value={v.label}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              variants: prev.variants.map((item, i) =>
                                i === idx ? { ...item, label: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Nama (mis: 10 TJ)"
                          className="col-span-4 min-h-[36px] rounded-lg border border-[#073F32]/15 px-2 text-xs font-bold text-[#073F32]"
                        />
                        <input
                          type="text"
                          value={v.spec}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              variants: prev.variants.map((item, i) =>
                                i === idx ? { ...item, spec: e.target.value } : item
                              ),
                            }))
                          }
                          placeholder="Fisik 9,5 mm"
                          className="col-span-4 min-h-[36px] rounded-lg border border-[#073F32]/15 px-2 text-xs text-[#073F32]"
                        />
                        <input
                          type="text"
                          inputMode="numeric"
                          value={v.price.toLocaleString("id-ID")}
                          onChange={(e) => {
                            const raw = e.target.value.replace(/\D/g, "");
                            setForm((prev) => ({
                              ...prev,
                              variants: prev.variants.map((item, i) =>
                                i === idx
                                  ? { ...item, price: raw ? Number(raw) : 0 }
                                  : item
                              ),
                            }));
                          }}
                          className="col-span-3 min-h-[36px] rounded-lg border border-[#073F32]/15 px-2 text-xs font-extrabold text-[#FF791C]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              variants: prev.variants.filter((_, i) => i !== idx),
                            }))
                          }
                          className="col-span-1 flex min-h-[36px] items-center justify-center text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] flex-1 rounded-xl border border-[#073F32]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#073F32]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submittingProd}
                  className="min-h-[44px] flex-1 rounded-xl bg-[#FF791C] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#e56812] disabled:opacity-60"
                >
                  {submittingProd
                    ? "Menyimpan..."
                    : editingId
                      ? "Simpan Perubahan"
                      : "Tambah Produk"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
