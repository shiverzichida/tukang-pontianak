"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Plus,
  Printer,
  Pencil,
  Copy,
  Trash2,
  Search,
  X,
  PackagePlus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { MaterialProduct } from "@/lib/productTypes";
import {
  DEFAULT_BANK_INFO,
  INVOICE_STATUSES,
  calcInvoiceSubtotal,
  formatRupiahInvoice,
  formatTanggalIndonesia,
  terbilangRupiah,
  type Invoice,
  type InvoiceItem,
  type InvoiceStatus,
} from "@/lib/invoiceTypes";

interface AdminInvoicesTabProps {
  invoices: Invoice[];
  setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
  products: MaterialProduct[];
}

interface InvoiceFormState {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  clientName: string;
  clientAddress: string;
  clientPhone: string;
  projectCategory: string;
  projectVolumeSummary: string;
  items: InvoiceItem[];
  dpAmount: number;
  profitAmount: number;
  bankInfo: string;
  notes: string;
}

function makeSuggestedInvoiceNumber(existing: Invoice[]): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const seq = String(existing.length + 1).padStart(3, "0");
  return `INV/TP/${yyyy}/${mm}/${seq}`;
}

function createEmptyItem(): InvoiceItem {
  return {
    id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: "",
    description: "",
    qty: 1,
    unit: "Paket",
    unitPrice: 0,
  };
}

function buildEmptyForm(existing: Invoice[]): InvoiceFormState {
  return {
    invoiceNumber: makeSuggestedInvoiceNumber(existing),
    issueDate: new Date().toISOString().slice(0, 10),
    dueDate: "",
    status: "Belum Lunas",
    clientName: "",
    clientAddress: "",
    clientPhone: "",
    projectCategory: "Pekerjaan Konstruksi & Material",
    projectVolumeSummary: "",
    items: [createEmptyItem()],
    dpAmount: 0,
    profitAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Konfirmasi pembayaran & koordinasi teknis lapangan dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
  };
}

export default function AdminInvoicesTab({
  invoices,
  setInvoices,
  products,
}: AdminInvoicesTabProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Semua" | InvoiceStatus>(
    "Semua"
  );
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [notice, setNotice] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<InvoiceFormState>(() =>
    buildEmptyForm(invoices)
  );
  const [submitting, setSubmitting] = useState(false);
  const [selectedCatalogKey, setSelectedCatalogKey] = useState("");

  // Flatten products + variants for quick-pick dropdown
  const catalogOptions = useMemo(() => {
    const opts: Array<{
      key: string;
      label: string;
      title: string;
      description: string;
      unit: string;
      price: number;
    }> = [];
    for (const p of products) {
      if (p.variants && p.variants.length > 0) {
        for (const v of p.variants) {
          opts.push({
            key: `${p.id}::${v.id}`,
            label: `${p.name} - ${v.label} (${formatRupiahInvoice(v.price)} / ${p.unit})`,
            title: `${p.name} (${v.label})`,
            description: v.spec || p.description || "",
            unit: p.unit,
            price: v.price,
          });
        }
      } else {
        opts.push({
          key: p.id,
          label: `${p.name} (${formatRupiahInvoice(p.price)} / ${p.unit})`,
          title: p.name,
          description: p.description || "",
          unit: p.unit,
          price: p.price,
        });
      }
    }
    return opts;
  }, [products]);

  const filteredInvoices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return invoices.filter((inv) => {
      if (statusFilter !== "Semua" && inv.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        inv.invoiceNumber.toLowerCase().includes(q) ||
        inv.clientName.toLowerCase().includes(q) ||
        (inv.projectCategory || "").toLowerCase().includes(q) ||
        inv.items.some((i) => i.title.toLowerCase().includes(q))
      );
    });
  }, [invoices, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredInvoices.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedInvoices = useMemo(
    () => filteredInvoices.slice(startIndex, startIndex + pageSize),
    [filteredInvoices, startIndex, pageSize]
  );

  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const items: Array<number | "ellipsis"> = [1];
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    if (start > 2) items.push("ellipsis");
    for (let i = start; i <= end; i += 1) items.push(i);
    if (end < totalPages - 1) items.push("ellipsis");
    items.push(totalPages);
    return items;
  }, [totalPages, currentPage]);

  const stats = useMemo(() => {
    let totalAmount = 0;
    let totalProfit = 0;
    let unpaidCount = 0;
    let paidCount = 0;
    for (const inv of invoices) {
      totalAmount += calcInvoiceSubtotal(inv.items);
      totalProfit += Math.max(0, Number(inv.profitAmount) || 0);
      if (inv.status === "Lunas") paidCount += 1;
      else unpaidCount += 1;
    }
    return {
      count: invoices.length,
      totalAmount,
      totalProfit,
      marginPct:
        totalAmount > 0 ? Math.round((totalProfit / totalAmount) * 1000) / 10 : 0,
      unpaidCount,
      paidCount,
    };
  }, [invoices]);

  const formSubtotal = useMemo(
    () => calcInvoiceSubtotal(form.items),
    [form.items]
  );
  const formRemaining = Math.max(0, formSubtotal - (form.dpAmount || 0));
  const formFinalTotal =
    form.dpAmount > 0 && form.dpAmount < formSubtotal
      ? formRemaining
      : formSubtotal;

  const openCreateModal = () => {
    setEditingId(null);
    setForm(buildEmptyForm(invoices));
    setSelectedCatalogKey("");
    setModalOpen(true);
  };

  const openEditModal = (inv: Invoice) => {
    setEditingId(inv.id);
    setForm({
      invoiceNumber: inv.invoiceNumber,
      issueDate: inv.issueDate,
      dueDate: inv.dueDate || "",
      status: inv.status,
      clientName: inv.clientName,
      clientAddress: inv.clientAddress,
      clientPhone: inv.clientPhone || "",
      projectCategory: inv.projectCategory || "",
      projectVolumeSummary: inv.projectVolumeSummary || "",
      items:
        inv.items.length > 0
          ? inv.items.map((it) => ({ ...it }))
          : [createEmptyItem()],
      dpAmount: inv.dpAmount || 0,
      profitAmount: inv.profitAmount || 0,
      bankInfo: inv.bankInfo || "",
      notes: inv.notes || "",
    });
    setSelectedCatalogKey("");
    setModalOpen(true);
  };

  const openDuplicateModal = (inv: Invoice) => {
    setEditingId(null);
    setForm({
      invoiceNumber: makeSuggestedInvoiceNumber(invoices),
      issueDate: new Date().toISOString().slice(0, 10),
      dueDate: "",
      status: "Belum Lunas",
      clientName: inv.clientName,
      clientAddress: inv.clientAddress,
      clientPhone: inv.clientPhone || "",
      projectCategory: inv.projectCategory || "",
      projectVolumeSummary: inv.projectVolumeSummary || "",
      items: inv.items.map((it, i) => ({
        ...it,
        id: `dup-${Date.now()}-${i}`,
      })),
      dpAmount: 0,
      profitAmount: 0,
      bankInfo: inv.bankInfo || "",
      notes: inv.notes || "",
    });
    setSelectedCatalogKey("");
    setModalOpen(true);
  };

  const addItemFromCatalog = (key: string) => {
    setSelectedCatalogKey(key);
    const chosen = catalogOptions.find((o) => o.key === key);
    if (!chosen) return;
    const newItem: InvoiceItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: chosen.title,
      description: chosen.description,
      qty: 1,
      unit: chosen.unit,
      unitPrice: chosen.price,
    };
    setForm((prev) => {
      const onlyOneEmpty =
        prev.items.length === 1 &&
        !prev.items[0].title.trim() &&
        prev.items[0].unitPrice === 0;
      return {
        ...prev,
        items: onlyOneEmpty ? [newItem] : [...prev.items, newItem],
      };
    });
    setSelectedCatalogKey("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const validItems = form.items.filter((i) => i.title.trim());
    if (validItems.length === 0) {
      setNotice("Minimal isi 1 item pekerjaan/material.");
      return;
    }

    setSubmitting(true);
    setNotice("");
    try {
      const url = editingId ? `/api/invoices/${editingId}` : "/api/invoices";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: validItems,
        }),
      });

      if (res.ok) {
        const saved = (await res.json()) as Invoice;
        if (editingId) {
          setInvoices((prev) =>
            prev.map((inv) => (inv.id === saved.id ? saved : inv))
          );
          setNotice(`Invoice ${saved.invoiceNumber} berhasil diperbarui ✓`);
        } else {
          setInvoices((prev) => [saved, ...prev]);
          setPage(1);
          setNotice(`Invoice ${saved.invoiceNumber} berhasil disimpan ✓`);
        }
        setModalOpen(false);
        setTimeout(() => setNotice(""), 3500);
      } else {
        const err = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        setNotice(err?.error || "Gagal menyimpan invoice.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (inv: Invoice) => {
    if (
      !window.confirm(
        `Hapus invoice "${inv.invoiceNumber}" (${inv.clientName})?`
      )
    ) {
      return;
    }
    const res = await fetch(`/api/invoices/${inv.id}`, { method: "DELETE" });
    if (res.ok) {
      setInvoices((prev) => prev.filter((item) => item.id !== inv.id));
      setNotice(`Invoice ${inv.invoiceNumber} berhasil dihapus ✓`);
      setTimeout(() => setNotice(""), 3000);
    }
  };

  return (
    <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Stats */}
      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#073F32]/10 bg-white p-4 shadow-xs">
          <div className="text-xs font-bold text-[#073F32]/65">
            Total Invoice Tersimpan
          </div>
          <div className="mt-1 text-2xl font-extrabold text-[#073F32]">
            {stats.count.toLocaleString("id-ID")} Invoice
          </div>
        </div>
        <div className="rounded-2xl border border-[#073F32]/10 bg-white p-4 shadow-xs">
          <div className="text-xs font-bold text-[#073F32]/65">
            Akumulasi Nilai Invoice
          </div>
          <div className="mt-1 text-2xl font-extrabold text-[#FF791C] tabular-nums">
            {formatRupiahInvoice(stats.totalAmount)}
          </div>
        </div>
        <div className="rounded-2xl border border-[#073F32]/10 bg-white p-4 shadow-xs">
          <div className="text-xs font-bold text-[#073F32]/65">
            Total Profit (Internal)
          </div>
          <div className="mt-1 text-2xl font-extrabold text-[#16A34A] tabular-nums">
            {formatRupiahInvoice(stats.totalProfit)}
          </div>
          {stats.totalProfit > 0 && (
            <div className="mt-0.5 text-[11px] font-semibold text-[#073F32]/60">
              Margin ~{stats.marginPct.toLocaleString("id-ID")}% dari total tagihan
            </div>
          )}
        </div>
        <div className="rounded-2xl border border-[#073F32]/10 bg-white p-4 shadow-xs">
          <div className="text-xs font-bold text-[#073F32]/65">
            Status Pembayaran
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-extrabold">
            <span className="text-[#FF791C]">
              {stats.unpaidCount} Proses / Belum Lunas
            </span>
            <span className="text-[#073F32]/30">&bull;</span>
            <span className="text-[#16A34A]">{stats.paidCount} Lunas</span>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-[#073F32]/10 bg-white p-5 shadow-xs sm:p-7">
        {/* Filter & Create Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#073F32]/10 pb-5 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative sm:w-72">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#073F32]/45" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Cari no. invoice, klien, item..."
                className="min-h-[44px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] pl-10 pr-3.5 text-sm font-semibold text-[#073F32] focus:border-[#073F32] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["Semua", ...INVOICE_STATUSES] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setPage(1);
                  }}
                  className={`min-h-[40px] rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    statusFilter === st
                      ? "bg-[#073F32] text-white"
                      : "border border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32]/80 hover:bg-[#073F32]/10"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {notice && (
              <span className="rounded-xl bg-[#16A34A]/15 px-3 py-2 text-xs font-bold text-[#16A34A]">
                {notice}
              </span>
            )}
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF791C] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#e56812]"
            >
              <Plus className="h-4 w-4" />
              Buat Invoice Baru
            </button>
          </div>
        </div>

        {/* Invoices List */}
        {filteredInvoices.length === 0 ? (
          <div className="py-12 text-center">
            <FileText className="mx-auto h-10 w-10 text-[#073F32]/30" />
            <p className="mt-3 text-sm font-bold text-[#073F32]">
              Belum ada invoice yang cocok.
            </p>
            <p className="mt-1 text-xs text-[#073F32]/65">
              Klik &ldquo;Buat Invoice Baru&rdquo; untuk membuat tagihan resmi
              TukangPontianak.
            </p>
          </div>
        ) : (
          <>
          <div className="mt-5 space-y-3.5">
            {paginatedInvoices.map((inv) => {
              const subtotal = calcInvoiceSubtotal(inv.items);
              const dp = Math.max(0, Number(inv.dpAmount) || 0);
              const remaining = Math.max(0, subtotal - dp);
              return (
                <div
                  key={inv.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#073F32]/15 bg-[#F7F6F0] p-4 sm:p-5 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#073F32] px-2.5 py-1 text-[11px] font-extrabold text-white">
                        {inv.invoiceNumber}
                      </span>
                      <span
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          inv.status === "Lunas"
                            ? "bg-[#16A34A]/15 text-[#15803D]"
                            : inv.status === "DP"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-[#FF791C]/15 text-[#c2540a]"
                        }`}
                      >
                        {inv.status}
                      </span>
                      <span className="text-xs font-semibold text-[#073F32]/65">
                        {formatTanggalIndonesia(inv.issueDate)}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-[#073F32]">
                      {inv.clientName}
                    </h3>

                    <p className="line-clamp-1 text-xs text-[#073F32]/75">
                      {inv.clientAddress.replace(/\n/g, ", ")}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#073F32]/75">
                      <span className="rounded-md bg-white px-2 py-0.5 font-semibold">
                        {inv.items.length} item
                      </span>
                      <span className="truncate">
                        {inv.items.map((i) => i.title).join(" • ")}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-3 border-t border-[#073F32]/10 pt-3 lg:items-end lg:border-t-0 lg:pt-0">
                    <div className="lg:text-right">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#073F32]/60">
                        Total Tagihan
                      </div>
                      <div className="text-xl font-extrabold tabular-nums text-[#FF791C]">
                        {formatRupiahInvoice(subtotal)}
                      </div>
                      {dp > 0 && dp < subtotal && (
                        <div className="text-[11px] font-semibold text-[#073F32]/75">
                          DP {formatRupiahInvoice(dp)} &bull; Sisa{" "}
                          <strong>{formatRupiahInvoice(remaining)}</strong>
                        </div>
                      )}
                      {(inv.profitAmount || 0) > 0 && (
                        <div className="mt-1 inline-flex items-center rounded-md bg-[#16A34A]/10 px-2 py-0.5 text-[11px] font-bold text-[#15803D] tabular-nums">
                          Profit: {formatRupiahInvoice(inv.profitAmount || 0)}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/admin/invoice/${inv.id}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#073F32] px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#0a5241]"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        Preview / PDF
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEditModal(inv)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-white px-3 py-2 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => openDuplicateModal(inv)}
                        title="Duplikat invoice"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-white px-3 py-2 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Duplikat
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(inv)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="mt-5 flex flex-col gap-3 border-t border-[#073F32]/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#073F32]/75">
              <span>
                Menampilkan{" "}
                <strong className="text-[#073F32]">
                  {startIndex + 1}–
                  {Math.min(startIndex + pageSize, filteredInvoices.length)}
                </strong>{" "}
                dari{" "}
                <strong className="text-[#073F32]">
                  {filteredInvoices.length}
                </strong>{" "}
                invoice
              </span>
              <label className="inline-flex items-center gap-1.5">
                <span>Per halaman:</span>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setPage(1);
                  }}
                  className="min-h-[36px] rounded-lg border border-[#073F32]/20 bg-[#F7F6F0] px-2 text-xs font-bold text-[#073F32] focus:border-[#073F32] focus:outline-none"
                >
                  {[5, 10, 20, 50].map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Navigasi halaman invoice"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, Math.min(p, totalPages) - 1))}
                  disabled={currentPage <= 1}
                  aria-label="Halaman sebelumnya"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[#073F32]/20 bg-white px-3 py-1.5 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sebelumnya</span>
                </button>

                {pageNumbers.map((item, idx) =>
                  item === "ellipsis" ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-1.5 text-xs font-bold text-[#073F32]/45"
                    >
                      &hellip;
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPage(item)}
                      aria-current={item === currentPage ? "page" : undefined}
                      className={`inline-flex h-[38px] min-w-[38px] items-center justify-center rounded-xl px-2.5 text-xs font-bold transition ${
                        item === currentPage
                          ? "bg-[#073F32] text-white"
                          : "border border-[#073F32]/15 bg-[#F7F6F0] text-[#073F32] hover:bg-[#073F32]/10"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() =>
                    setPage((p) => Math.min(totalPages, Math.min(p, totalPages) + 1))
                  }
                  disabled={currentPage >= totalPages}
                  aria-label="Halaman berikutnya"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-[#073F32]/20 bg-white px-3 py-1.5 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Berikutnya</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </nav>
            )}
          </div>
          </>
        )}
      </div>

      {/* Modal Create / Edit Invoice */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-[#073F32]/10 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#073F32]">
                  {editingId ? "Edit Invoice" : "Buat Invoice Baru"}
                </h2>
                <p className="text-xs text-[#073F32]/65">
                  Format A4 resmi TukangPontianak, siap cetak atau simpan PDF.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F6F0] text-[#073F32]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-5">
              {/* Metadata Row */}
              <div className="grid gap-3.5 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#073F32]">
                    No. Invoice *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.invoiceNumber}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        invoiceNumber: e.target.value,
                      }))
                    }
                    className="min-h-[42px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3 text-xs font-bold text-[#073F32]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#073F32]">
                    Tanggal Terbit *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.issueDate}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        issueDate: e.target.value,
                      }))
                    }
                    className="min-h-[42px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3 text-xs font-semibold text-[#073F32]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#073F32]">
                    Jatuh Tempo (Opsional)
                  </label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, dueDate: e.target.value }))
                    }
                    className="min-h-[42px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3 text-xs font-semibold text-[#073F32]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#073F32]">
                    Status Pembayaran
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value as InvoiceStatus,
                      }))
                    }
                    className="min-h-[42px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3 text-xs font-bold text-[#073F32]"
                  >
                    {INVOICE_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Client Info */}
              <div className="rounded-2xl border border-[#073F32]/15 bg-[#F7F6F0] p-4">
                <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#073F32]">
                  Data Klien / Perusahaan (Ditujukan Kepada)
                </div>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#073F32]">
                      Nama Perusahaan / Klien *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.clientName}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          clientName: e.target.value,
                        }))
                      }
                      placeholder="Contoh: PT. SAINS TEKNIK ECOSOLUSINDO"
                      className="min-h-[42px] w-full rounded-xl border border-[#073F32]/20 bg-white px-3 text-sm font-bold text-[#073F32]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#073F32]">
                      No. Telp / WA Klien (Opsional)
                    </label>
                    <input
                      type="text"
                      value={form.clientPhone}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          clientPhone: e.target.value,
                        }))
                      }
                      placeholder="Contoh: 0812-xxxx-xxxx"
                      className="min-h-[42px] w-full rounded-xl border border-[#073F32]/20 bg-white px-3 text-sm text-[#073F32]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-[#073F32]">
                      Alamat Klien
                    </label>
                    <textarea
                      rows={2}
                      value={form.clientAddress}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          clientAddress: e.target.value,
                        }))
                      }
                      placeholder="Jl. Raya ...&#10;Kecamatan, Kota & Kode Pos"
                      className="w-full rounded-xl border border-[#073F32]/20 bg-white p-3 text-xs text-[#073F32]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#073F32]">
                      Kategori Pekerjaan
                    </label>
                    <input
                      type="text"
                      value={form.projectCategory}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          projectCategory: e.target.value,
                        }))
                      }
                      placeholder="Contoh: Pancang & Material Cerucuk"
                      className="min-h-[40px] w-full rounded-xl border border-[#073F32]/20 bg-white px-3 text-xs font-semibold text-[#073F32]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#073F32]">
                      Ringkasan Volume (Opsional)
                    </label>
                    <input
                      type="text"
                      value={form.projectVolumeSummary}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          projectVolumeSummary: e.target.value,
                        }))
                      }
                      placeholder="Contoh: 256 Batang (Panjang 4 m)"
                      className="min-h-[40px] w-full rounded-xl border border-[#073F32]/20 bg-white px-3 text-xs font-semibold text-[#073F32]"
                    />
                  </div>
                </div>
              </div>

              {/* Line Items */}
              <div className="rounded-2xl border border-[#073F32]/15 bg-white p-4">
                <div className="flex flex-col justify-between gap-3 border-b border-[#073F32]/10 pb-3 sm:flex-row sm:items-center">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#073F32]">
                      Rincian Item Pekerjaan &amp; Material
                    </div>
                    <p className="text-[11px] text-[#073F32]/65">
                      Isi manual atau pilih cepat dari katalog `/material`.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex items-center gap-1.5">
                      <PackagePlus className="h-4 w-4 text-[#073F32]/70" />
                      <select
                        value={selectedCatalogKey}
                        onChange={(e) => addItemFromCatalog(e.target.value)}
                        className="min-h-[38px] max-w-[240px] rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-2.5 text-xs font-semibold text-[#073F32]"
                      >
                        <option value="">+ Ambil dari Katalog...</option>
                        {catalogOptions.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          items: [...prev.items, createEmptyItem()],
                        }))
                      }
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-[#073F32] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Tambah Baris
                    </button>
                  </div>
                </div>

                <div className="mt-3 space-y-3">
                  {form.items.map((item, idx) => {
                    const lineTotal = Math.round(
                      (Number(item.qty) || 0) * (Number(item.unitPrice) || 0)
                    );
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#073F32]/15 bg-[#F7F6F0] p-3"
                      >
                        <div className="grid gap-2.5 sm:grid-cols-12 sm:items-end">
                          <div className="sm:col-span-4">
                            <label className="mb-1 block text-[11px] font-bold text-[#073F32]">
                              #{idx + 1} Nama Pekerjaan / Barang *
                            </label>
                            <input
                              type="text"
                              required
                              value={item.title}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  items: prev.items.map((it, i) =>
                                    i === idx
                                      ? { ...it, title: e.target.value }
                                      : it
                                  ),
                                }))
                              }
                              placeholder="Contoh: Jasa Pancang Cerucuk"
                              className="min-h-[38px] w-full rounded-lg border border-[#073F32]/20 bg-white px-2.5 text-xs font-bold text-[#073F32]"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="mb-1 block text-[11px] font-bold text-[#073F32]">
                              Qty
                            </label>
                            <input
                              type="number"
                              min={0}
                              step="any"
                              value={item.qty}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  items: prev.items.map((it, i) =>
                                    i === idx
                                      ? {
                                          ...it,
                                          qty: Math.max(
                                            0,
                                            Number(e.target.value) || 0
                                          ),
                                        }
                                      : it
                                  ),
                                }))
                              }
                              className="min-h-[38px] w-full rounded-lg border border-[#073F32]/20 bg-white px-2.5 text-xs font-bold text-[#073F32]"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="mb-1 block text-[11px] font-bold text-[#073F32]">
                              Satuan
                            </label>
                            <input
                              type="text"
                              value={item.unit}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  items: prev.items.map((it, i) =>
                                    i === idx
                                      ? { ...it, unit: e.target.value }
                                      : it
                                  ),
                                }))
                              }
                              placeholder="Paket / Batang"
                              className="min-h-[38px] w-full rounded-lg border border-[#073F32]/20 bg-white px-2.5 text-xs font-semibold text-[#073F32]"
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label className="mb-1 block text-[11px] font-bold text-[#073F32]">
                              Harga Satuan (Rp)
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              value={item.unitPrice.toLocaleString("id-ID")}
                              onChange={(e) => {
                                const raw = e.target.value.replace(/\D/g, "");
                                setForm((prev) => ({
                                  ...prev,
                                  items: prev.items.map((it, i) =>
                                    i === idx
                                      ? {
                                          ...it,
                                          unitPrice: raw ? Number(raw) : 0,
                                        }
                                      : it
                                  ),
                                }));
                              }}
                              className="min-h-[38px] w-full rounded-lg border border-[#073F32]/20 bg-white px-2.5 text-xs font-extrabold text-[#FF791C] tabular-nums"
                            />
                          </div>

                          <div className="flex items-center justify-end sm:col-span-1">
                            <button
                              type="button"
                              disabled={form.items.length <= 1}
                              onClick={() =>
                                setForm((prev) => ({
                                  ...prev,
                                  items: prev.items.filter((_, i) => i !== idx),
                                }))
                              }
                              className="flex h-[38px] w-full items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 disabled:opacity-35"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="sm:col-span-8">
                            <input
                              type="text"
                              value={item.description}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  items: prev.items.map((it, i) =>
                                    i === idx
                                      ? { ...it, description: e.target.value }
                                      : it
                                  ),
                                }))
                              }
                              placeholder="Keterangan / spesifikasi item (opsional), misal: 1 paket (256 batang, panjang 4 meter)"
                              className="min-h-[34px] w-full rounded-lg border border-[#073F32]/15 bg-white px-2.5 text-xs text-[#073F32]"
                            />
                          </div>
                          <div className="flex items-center justify-between sm:col-span-4 sm:justify-end sm:gap-2">
                            <span className="text-[11px] font-semibold text-[#073F32]/65">
                              Jumlah:
                            </span>
                            <span className="text-xs font-extrabold tabular-nums text-[#073F32]">
                              {formatRupiahInvoice(lineTotal)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Totals, DP & Notes */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#073F32]">
                      Uang Muka / DP Sudah Dibayar (Rp, opsional)
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={(form.dpAmount || 0).toLocaleString("id-ID")}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setForm((prev) => ({
                          ...prev,
                          dpAmount: raw ? Number(raw) : 0,
                        }));
                      }}
                      className="min-h-[42px] w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-3 text-sm font-extrabold text-[#073F32] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#15803D]">
                      Profit Bersih (Rp, internal &mdash; tidak tampil di PDF)
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={(form.profitAmount || 0).toLocaleString("id-ID")}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setForm((prev) => ({
                          ...prev,
                          profitAmount: raw ? Number(raw) : 0,
                        }));
                      }}
                      className="min-h-[42px] w-full rounded-xl border border-[#16A34A]/30 bg-[#16A34A]/5 px-3 text-sm font-extrabold text-[#15803D] tabular-nums focus:border-[#16A34A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#073F32]">
                      Info Rekening Transfer (Opsional)
                    </label>
                    <textarea
                      rows={2}
                      value={form.bankInfo}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          bankInfo: e.target.value,
                        }))
                      }
                      placeholder="Contoh: Bank BCA 1234567890 a.n. TukangPontianak"
                      className="w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] p-2.5 text-xs text-[#073F32]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#073F32]">
                      Catatan Kaki / Keterangan (1 baris = 1 poin)
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] p-2.5 text-xs text-[#073F32]"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#073F32]/15 bg-[#F7F6F0] p-4">
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#073F32]">
                      Ringkasan Total
                    </div>
                    <div className="flex justify-between text-xs text-[#073F32]/75">
                      <span>Subtotal ({form.items.length} item)</span>
                      <span className="font-bold tabular-nums text-[#073F32]">
                        {formatRupiahInvoice(formSubtotal)}
                      </span>
                    </div>
                    {form.dpAmount > 0 && (
                      <div className="flex justify-between text-xs text-[#073F32]/75">
                        <span>Dikurangi DP</span>
                        <span className="font-bold tabular-nums text-[#FF791C]">
                          - {formatRupiahInvoice(form.dpAmount)}
                        </span>
                      </div>
                    )}
                    {form.profitAmount > 0 && (
                      <div className="flex justify-between text-xs text-[#15803D]">
                        <span>Profit Internal</span>
                        <span className="font-bold tabular-nums">
                          {formatRupiahInvoice(form.profitAmount)}
                          {formSubtotal > 0
                            ? ` (${((form.profitAmount / formSubtotal) * 100).toFixed(1)}%)`
                            : ""}
                        </span>
                      </div>
                    )}
                    <div className="rounded-xl bg-[#073F32] p-3.5 text-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                        {form.dpAmount > 0 && form.dpAmount < formSubtotal
                          ? "Sisa Tagihan"
                          : "Total Tagihan"}
                      </div>
                      <div className="mt-0.5 text-2xl font-extrabold tabular-nums">
                        {formatRupiahInvoice(formFinalTotal)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl bg-white p-3">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#073F32]/65">
                      Terbilang
                    </div>
                    <div className="mt-0.5 text-xs font-bold italic text-[#073F32]">
                      # {terbilangRupiah(formFinalTotal)} #
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5 border-t border-[#073F32]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] flex-1 rounded-xl border border-[#073F32]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#073F32]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] flex-1 rounded-xl bg-[#FF791C] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#e56812] disabled:opacity-60"
                >
                  {submitting
                    ? "Menyimpan..."
                    : editingId
                      ? "Simpan Perubahan Invoice"
                      : "Simpan Invoice ke Database"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
