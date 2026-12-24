"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Search,
  Package,
  Box,
  ShoppingCart,
  Plus,
  Minus,
  X,
  ArrowRight,
  Trash2,
} from "lucide-react";
import { formatRupiah } from "@/lib/simulatorData";
import {
  DEFAULT_PRODUCTS,
  PRODUCT_CATEGORIES,
  type MaterialProduct,
  type ProductVariant,
} from "@/lib/productTypes";
import { getWaLink } from "@/lib/data";
import SemenPreOrderForm from "@/components/SemenPreOrderForm";

interface CartItem {
  key: string;
  product: MaterialProduct;
  variant?: ProductVariant;
  unitPrice: number;
  qty: number;
}

export default function MaterialCatalogClient() {
  const [products, setProducts] = useState<MaterialProduct[]>(DEFAULT_PRODUCTS);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [sortBy, setSortBy] = useState<"featured" | "cheap" | "expensive">(
    "featured"
  );
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});
  const [activeProduct, setActiveProduct] = useState<MaterialProduct | null>(
    null
  );

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetch("/api/products", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProducts(data);
      })
      .catch(() => {});
  }, []);

  const getSelectedVariant = (
    product: MaterialProduct
  ): ProductVariant | undefined => {
    if (!product.variants || product.variants.length === 0) return undefined;
    const chosenId = selectedVariants[product.id];
    return (
      product.variants.find((v) => v.id === chosenId) || product.variants[0]
    );
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        Boolean(
          p.variants?.some(
            (v) =>
              v.label.toLowerCase().includes(q) ||
              v.spec.toLowerCase().includes(q)
          )
        );
      const matchCat =
        selectedCategory === "Semua" || p.category === selectedCategory;
      return matchSearch && matchCat;
    });

    return [...list].sort((a, b) => {
      const aPrice = a.variants?.[0]?.price ?? a.price;
      const bPrice = b.variants?.[0]?.price ?? b.price;
      if (sortBy === "cheap") return aPrice - bPrice;
      if (sortBy === "expensive") return bPrice - aPrice;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });
  }, [products, search, selectedCategory, sortBy]);

  const addToCart = (product: MaterialProduct, variant?: ProductVariant) => {
    if (product.status === "Habis") return;
    const key = `${product.id}::${variant?.id || "default"}`;
    const unitPrice = variant ? variant.price : product.price;
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.key === key);
      if (idx >= 0) {
        return prev.map((c, i) =>
          i === idx ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { key, product, variant, unitPrice, qty: 1 }];
    });
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const cartTotalCount = cart.reduce((acc, c) => acc + c.qty, 0);
  const cartTotalAmount = cart.reduce(
    (acc, c) => acc + c.unitPrice * c.qty,
    0
  );

  const checkoutWaHref = useMemo(() => {
    if (cart.length === 0) {
      return getWaLink(
        "Halo TukangPontianak, saya ingin menanyakan stok dan harga bahan bangunan."
      );
    }
    const lines = cart
      .map((c, i) => {
        const label = c.variant
          ? `${c.product.name} - ${c.variant.label} (${c.variant.spec})`
          : c.product.name;
        return `${i + 1}. ${label} (${c.qty} ${c.product.unit}) = ${formatRupiah(c.unitPrice * c.qty)}`;
      })
      .join("\n");
    return getWaLink(
      `Halo TukangPontianak, saya ingin memesan bahan bangunan berikut:\n${lines}\n\nPerkiraan Total: ${formatRupiah(cartTotalAmount)}\nMohon info ongkir dan ketersediaan stok untuk pengiriman ke Pontianak.`
    );
  }, [cart, cartTotalAmount]);

  const semenProduct = useMemo(
    () => products.find((p) => p.id === "prod-semen"),
    [products]
  );

  return (
    <>
      <SemenPreOrderForm unitPrice={semenProduct?.price ?? 99500} />
      <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 lg:px-8">
      {/* Search, Filter & Sort Toolbar */}
      <div className="rounded-3xl border border-[#073F32]/10 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#073F32]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari besi 6, besi 10, 13 ulir, semen, pasir, batu split, cerucuk..."
              className="min-h-[44px] w-full rounded-xl border border-[#073F32]/15 bg-[#F7F6F0] pl-10 pr-4 text-sm font-semibold text-[#073F32] placeholder:font-normal focus:border-[#073F32] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "cheap" | "expensive")
              }
              className="min-h-[44px] rounded-xl border border-[#073F32]/15 bg-[#F7F6F0] px-3.5 text-xs font-bold text-[#073F32] focus:outline-none"
            >
              <option value="featured">Urutkan: Unggulan</option>
              <option value="cheap">Harga Termurah</option>
              <option value="expensive">Harga Termahal</option>
            </select>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#073F32] px-4 py-2 text-xs font-bold text-white"
            >
              <ShoppingCart className="h-4 w-4 text-[#FF791C]" />
              <span>Keranjang</span>
              {cartTotalCount > 0 && (
                <span className="rounded-full bg-[#FF791C] px-2 py-0.5 text-[11px] font-extrabold text-white">
                  {cartTotalCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {["Semua", ...PRODUCT_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-[#FF791C] text-white shadow-xs"
                  : "border border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32] hover:border-[#FF791C]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#073F32]/10 bg-white p-10 text-center">
          <p className="text-base font-extrabold text-[#073F32]">
            Produk tidak ditemukan.
          </p>
          <p className="mt-1 text-sm text-[#073F32]/70">
            Coba kata kunci lain atau tanyakan langsung kebutuhan material Anda
            via WhatsApp.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((item) => {
            const activeVar = getSelectedVariant(item);
            const displayPrice = activeVar ? activeVar.price : item.price;
            const cartKey = `${item.id}::${activeVar?.id || "default"}`;
            const inCart = cart.find((c) => c.key === cartKey);

            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#073F32]/10 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  {/* 16:10 Image / Branded Placeholder */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF3EF]">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7F6F0] to-[#E5ECE6] text-[#073F32]/40">
                        <Package className="h-12 w-12" />
                        <span className="mt-1 text-[11px] font-bold uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                    )}

                    {/* Badges */}
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold shadow-xs ${
                          item.status === "Tersedia"
                            ? "bg-[#16A34A] text-white"
                            : item.status === "Pre-Order"
                              ? "bg-amber-500 text-white"
                              : "bg-red-600 text-white"
                        }`}
                      >
                        {item.status}
                      </span>
                      {item.featured && (
                        <span className="rounded-full bg-[#073F32] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-xs">
                          Unggulan
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#073F32]/55">
                      {item.category}
                    </span>
                    <h2 className="mt-1 text-lg font-extrabold text-[#073F32]">
                      {item.name}
                    </h2>
                    <div className="mt-1.5 flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-[#FF791C]">
                        {formatRupiah(displayPrice)}
                      </span>
                      <span className="text-xs font-bold text-[#073F32]/65">
                        / {item.unit}
                      </span>
                    </div>

                    {activeVar && (
                      <p className="mt-1 text-xs font-bold text-[#073F32]">
                        Varian: {activeVar.label}{" "}
                        <span className="font-normal text-[#073F32]/70">
                          ({activeVar.spec})
                        </span>
                      </p>
                    )}

                    {/* Variant Selector Chips */}
                    {item.variants && item.variants.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.variants.map((v) => {
                          const isChosen = activeVar?.id === v.id;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({
                                  ...prev,
                                  [item.id]: v.id,
                                }))
                              }
                              className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                                isChosen
                                  ? "border-[#073F32] bg-[#073F32] text-white"
                                  : "border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32] hover:border-[#FF791C]"
                              }`}
                            >
                              {v.label}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#073F32]/75">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 border-t border-[#073F32]/10 p-4 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveProduct(item)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-[#073F32]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
                  >
                    Detail
                  </button>

                  {item.id === "prod-semen" ? (
                    <a
                      href="#preorder-semen"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FF791C] px-4 py-2 text-xs font-bold text-white hover:bg-[#e56812]"
                    >
                      <Package className="h-3.5 w-3.5" />
                      Form Pre-Order
                    </a>
                  ) : inCart ? (
                    <div className="flex flex-1 items-center justify-between rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-2">
                      <button
                        type="button"
                        onClick={() => updateCartQty(cartKey, -1)}
                        className="flex min-h-[44px] min-w-[36px] items-center justify-center text-[#073F32]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-xs font-extrabold text-[#073F32]">
                        {inCart.qty.toLocaleString("id-ID")} {item.unit}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(cartKey, 1)}
                        className="flex min-h-[44px] min-w-[36px] items-center justify-center text-[#073F32]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={item.status === "Habis"}
                      onClick={() => addToCart(item, activeVar)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FF791C] px-4 py-2 text-xs font-bold text-white hover:bg-[#e56812] disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      {item.status === "Habis" ? "Stok Habis" : "+ Keranjang"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Simulator CTA Banner */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#073F32] p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-base font-extrabold sm:text-lg">
            Bingung hitung butuh berapa sak semen, m³ pasir, atau batang besi?
          </p>
          <p className="mt-1 text-xs text-white/80 sm:text-sm">
            Gunakan Simulator Denah 3D kami — langsung keluar jumlah kebutuhan
            bahan dan RAB otomatis.
          </p>
        </div>
        <Link
          href="/simulator"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#FF791C] px-5 py-3 text-xs font-bold text-white hover:bg-[#e56812]"
        >
          <Box className="h-4 w-4" />
          Hitung di Simulator 3D
        </Link>
      </div>

      {/* MODAL DETAIL PRODUK */}
      {activeProduct && (() => {
        const modalVar = getSelectedVariant(activeProduct);
        const modalPrice = modalVar ? modalVar.price : activeProduct.price;
        const waDirectText = modalVar
          ? `Halo TukangPontianak, saya ingin memesan "${activeProduct.name} - ${modalVar.label} (${modalVar.spec})" (${formatRupiah(modalPrice)} / ${activeProduct.unit}).`
          : `Halo TukangPontianak, saya ingin memesan "${activeProduct.name}" (${formatRupiah(modalPrice)} / ${activeProduct.unit}).`;

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-lg bg-[#F7F6F0] px-2.5 py-1 text-[11px] font-bold text-[#073F32]">
                    {activeProduct.category}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold text-[#073F32]">
                    {activeProduct.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#073F32]/60 hover:bg-[#F7F6F0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {activeProduct.imageUrl && (
                <img
                  src={activeProduct.imageUrl}
                  alt={activeProduct.name}
                  className="mt-4 aspect-[16/10] w-full rounded-2xl border border-[#073F32]/10 object-cover"
                />
              )}

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-[#FF791C]">
                  {formatRupiah(modalPrice)}
                </span>
                <span className="text-sm font-bold text-[#073F32]/65">
                  / {activeProduct.unit}
                </span>
              </div>

              {activeProduct.variants && activeProduct.variants.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-bold text-[#073F32]">
                    Pilih Varian Ukuran / Merek:
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {activeProduct.variants.map((v) => {
                      const isChosen = modalVar?.id === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [activeProduct.id]: v.id,
                            }))
                          }
                          className={`min-h-[44px] rounded-xl border p-2.5 text-left transition ${
                            isChosen
                              ? "border-[#073F32] bg-[#EEF3EF]"
                              : "border-[#073F32]/15 bg-[#F7F6F0]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 text-xs font-extrabold text-[#073F32]">
                            <span>{v.label}</span>
                            <span className="text-[#FF791C]">
                              {formatRupiah(v.price)}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#073F32]/70">
                            {v.spec}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[#073F32]/85">
                {activeProduct.description}
              </p>

              {activeProduct.seoSlug && (
                <Link
                  href={`/material/${activeProduct.seoSlug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#073F32] underline hover:text-[#FF791C]"
                >
                  Lihat Panduan &amp; Spesifikasi Lengkap
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}

              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  disabled={activeProduct.status === "Habis"}
                  onClick={() => {
                    addToCart(activeProduct, modalVar);
                    setActiveProduct(null);
                    setCartOpen(true);
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-4 py-2.5 text-xs font-bold text-[#073F32]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  + Tambah ke Keranjang
                </button>
                <a
                  href={getWaLink(waDirectText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#e56812]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pesan Langsung WA
                </a>
              </div>
            </div>
          </div>
        );
      })()}

      {/* MODAL KERANJANG WHATSAPP */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4">
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-[#073F32]/10 pb-3">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-[#FF791C]" />
                <h3 className="text-lg font-extrabold text-[#073F32]">
                  Keranjang Pesanan Bahan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#073F32]/60 hover:bg-[#F7F6F0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#073F32]/70">
                Keranjang masih kosong. Pilih bahan bangunan yang ingin Anda
                pesan terlebih dahulu.
              </p>
            ) : (
              <>
                <div className="mt-4 space-y-3">
                  {cart.map((c) => (
                    <div
                      key={c.key}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#073F32]/10 bg-[#F7F6F0] p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-extrabold text-[#073F32]">
                          {c.product.name}
                          {c.variant ? ` • ${c.variant.label}` : ""}
                        </p>
                        <p className="text-[11px] font-bold text-[#FF791C]">
                          {formatRupiah(c.unitPrice * c.qty)} (
                          {c.qty.toLocaleString("id-ID")} {c.product.unit})
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => updateCartQty(c.key, -1)}
                          className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg bg-white text-[#073F32]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateCartQty(c.key, 1)}
                          className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg bg-white text-[#073F32]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#073F32]/10 pt-4">
                  <span className="text-xs font-bold text-[#073F32]/75">
                    Perkiraan Total
                  </span>
                  <span className="text-xl font-extrabold text-[#FF791C]">
                    {formatRupiah(cartTotalAmount)}
                  </span>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCart([])}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 text-xs font-bold text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                    Kosongkan
                  </button>
                  <a
                    href={checkoutWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#15803d]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Kirim Pesanan ke WhatsApp
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* STICKY CART BAR WHEN ITEMS > 0 */}
      {cartTotalCount > 0 && !cartOpen && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#073F32]/15 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div>
              <p className="text-[11px] font-bold text-[#073F32]/70">
                {cartTotalCount} item di keranjang bahan
              </p>
              <p className="text-lg font-extrabold text-[#FF791C]">
                {formatRupiah(cartTotalAmount)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#15803d]"
            >
              <ShoppingCart className="h-4 w-4" />
              Lihat &amp; Pesan via WA
            </button>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
