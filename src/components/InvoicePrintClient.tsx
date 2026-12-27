"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Printer, MessageCircle, Eye } from "lucide-react";
import InvoiceDocument from "@/components/InvoiceDocument";
import { getWaLink } from "@/lib/data";
import {
  calcInvoiceSubtotal,
  formatRupiahInvoice,
  formatTanggalIndonesia,
  type Invoice,
} from "@/lib/invoiceTypes";

export default function InvoicePrintClient({ invoice }: { invoice: Invoice }) {
  const [showStatus, setShowStatus] = useState(false);

  const pdfFileName = useMemo(() => {
    const safeNumber = (invoice.invoiceNumber || "INVOICE")
      .replace(/[\\/:*?"<>|]+/g, "-")
      .replace(/\s+/g, " ")
      .trim();
    const safeClient = (invoice.clientName || "")
      .replace(/[\\/:*?"<>|]+/g, "-")
      .replace(/\s+/g, " ")
      .trim();
    return safeClient ? `${safeNumber} - ${safeClient}` : safeNumber;
  }, [invoice.clientName, invoice.invoiceNumber]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = pdfFileName;
    return () => {
      document.title = prevTitle;
    };
  }, [pdfFileName]);

  const handlePrint = () => {
    document.title = pdfFileName;
    window.print();
  };

  const subtotal = calcInvoiceSubtotal(invoice.items);
  const dpAmount = Math.max(0, Number(invoice.dpAmount) || 0);
  const finalTotal =
    dpAmount > 0 && dpAmount < subtotal ? subtotal - dpAmount : subtotal;

  const waMessage = [
    `*INVOICE ${invoice.invoiceNumber}*`,
    `Tanggal: ${formatTanggalIndonesia(invoice.issueDate)}`,
    `Kepada: ${invoice.clientName}`,
    "",
    ...invoice.items.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} (${item.qty.toLocaleString("id-ID")} ${item.unit} x ${formatRupiahInvoice(item.unitPrice)}) = ${formatRupiahInvoice(Math.round(item.qty * item.unitPrice))}`
    ),
    "",
    dpAmount > 0
      ? `Subtotal: ${formatRupiahInvoice(subtotal)}\nDP: ${formatRupiahInvoice(dpAmount)}\n*Sisa Tagihan: ${formatRupiahInvoice(finalTotal)}*`
      : `*Total Tagihan: ${formatRupiahInvoice(finalTotal)}*`,
  ].join("\n");

  return (
    <div className="min-h-screen bg-[#E6EAE6] pb-12 print:min-h-0 print:bg-white print:pb-0">
      {/* Toolbar (hidden when printing / saving as PDF) */}
      <div className="sticky top-0 z-30 border-b border-[#073F32]/15 bg-white/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/admin?tab=invoices"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0]"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Admin
            </Link>
            <div className="hidden sm:block">
              <div className="text-xs font-extrabold text-[#073F32]">
                {invoice.invoiceNumber}
              </div>
              <div className="text-[11px] text-[#073F32]/65">
                {invoice.clientName}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowStatus((v) => !v)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                showStatus
                  ? "border-[#073F32] bg-[#073F32]/10 text-[#073F32]"
                  : "border-[#073F32]/20 bg-white text-[#073F32]/75"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {showStatus ? "Status Ditampilkan" : "Sembunyikan Status"}
            </button>

            <a
              href={getWaLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#16A34A]/30 bg-[#16A34A]/10 px-3.5 py-2 text-xs font-bold text-[#15803D] hover:bg-[#16A34A]/20"
            >
              <MessageCircle className="h-4 w-4" />
              Kirim Ringkasan WA
            </a>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#FF791C] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#e56812]"
            >
              <Printer className="h-4 w-4" />
              Cetak / Simpan PDF
            </button>
          </div>
        </div>
      </div>

      {/* Print tip */}
      <div className="mx-auto mt-4 max-w-[210mm] px-4 print:hidden sm:px-0">
        <div className="rounded-xl border border-[#073F32]/15 bg-white/85 px-4 py-2.5 text-xs text-[#073F32]/80">
          Tips PDF rapi: Klik <strong>Cetak / Simpan PDF</strong> &rarr; pilih
          tujuan <strong>Save as PDF (Simpan sebagai PDF)</strong> &rarr;
          ukuran kertas <strong>A4</strong> &rarr; nonaktifkan{" "}
          <em>Headers and footers</em> &amp; aktifkan{" "}
          <em>Background graphics</em>.
        </div>
      </div>

      {/* Invoice A4 Canvas */}
      <div className="mt-4 px-2 print:mt-0 print:px-0">
        <InvoiceDocument invoice={invoice} showStatus={showStatus} />
      </div>
    </div>
  );
}
