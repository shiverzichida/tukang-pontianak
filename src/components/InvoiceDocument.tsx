"use client";

import { BUSINESS_INFO } from "@/lib/seoData";
import {
  calcInvoiceSubtotal,
  formatRupiahInvoice,
  formatTanggalIndonesia,
  terbilangRupiah,
  type Invoice,
} from "@/lib/invoiceTypes";

interface InvoiceDocumentProps {
  invoice: Invoice;
  showStatus?: boolean;
}

export default function InvoiceDocument({
  invoice,
  showStatus = false,
}: InvoiceDocumentProps) {
  const subtotal = calcInvoiceSubtotal(invoice.items);
  const dpAmount = Math.max(0, Number(invoice.dpAmount) || 0);
  const remaining = Math.max(0, subtotal - dpAmount);
  const finalTotal = dpAmount > 0 && dpAmount < subtotal ? remaining : subtotal;

  const noteLines = (invoice.notes || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const bankLines = (invoice.bankInfo || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const statusColor =
    invoice.status === "Lunas"
      ? "border-[#16A34A] bg-[#16A34A]/10 text-[#15803D]"
      : invoice.status === "DP"
        ? "border-amber-500 bg-amber-50 text-amber-800"
        : "border-[#FF791C] bg-[#FF791C]/10 text-[#c2540a]";

  return (
    <article
      className="invoice-sheet relative mx-auto flex w-full max-w-[210mm] flex-col justify-between overflow-hidden bg-white p-5 pt-7 text-[#162722] shadow-lg sm:min-h-[275mm] sm:px-[15mm] sm:pb-[11mm] sm:pt-[13mm] print:m-0 print:w-full print:max-w-none print:overflow-visible print:px-[11mm] print:pb-[7mm] print:pt-[9mm] print:shadow-none"
      style={{
        printColorAdjust: "exact",
        WebkitPrintColorAdjust: "exact",
      }}
    >
      {/* Top 2-tone Brand Accent Strip */}
      <div
        className="absolute inset-x-0 top-0 h-[5mm] print:h-[4mm]"
        style={{
          background:
            "linear-gradient(90deg, #073F32 0%, #073F32 72%, #FF791C 72%, #FF791C 100%)",
        }}
      />

      <div>
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 border-b-2 border-[#073F32] pb-5 pt-2 sm:flex-row sm:items-start print:flex-row print:items-start print:gap-3 print:pb-3.5 print:pt-1">
          <div className="sm:max-w-[60%] print:max-w-[60%]">
            <div className="mb-2 flex items-center gap-3 print:mb-1.5 print:gap-2.5">
              {/* Official TukangPontianak SVG Logo */}
              <svg
                className="h-11 w-11 shrink-0 sm:h-12 sm:w-12 print:h-10 print:w-10"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                fill="none"
              >
                <rect width="64" height="64" rx="16" fill="#073F32" />
                <path
                  d="M16 30L32 16L48 30V48C48 49.1046 47.1046 50 46 50H18C16.8954 50 16 49.1046 16 48V30Z"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="46" cy="46" r="12" fill="#FF791C" />
                <path
                  d="M49.5 42.5C48.3 41.3 46.5 41.1 45.1 41.9L42 38.8L39.8 41L42.9 44.1C42.1 45.5 42.3 47.3 43.5 48.5C44.7 49.7 46.5 49.9 47.9 49.1L50.5 51.7L52.2 50L49.6 47.4C50.4 46 50.7 43.7 49.5 42.5Z"
                  fill="#FFFFFF"
                />
              </svg>
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-[#073F32] leading-tight">
                  Tukang<span className="text-[#FF791C]">Pontianak</span>
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-[#4f645e]">
                  Jasa Tukang, Pondasi Cerucuk &amp; Material Bangunan
                </div>
              </div>
            </div>

            <div className="text-[10.5px] leading-relaxed text-[#445852]">
              {BUSINESS_INFO.streetAddress}, {BUSINESS_INFO.addressLocality},
              <br />
              {BUSINESS_INFO.addressRegion} {BUSINESS_INFO.postalCode}
              <br />
              WhatsApp: <strong>{BUSINESS_INFO.phoneDisplay}</strong> &bull;
              Web: <strong>tukangpontianak.biz.id</strong>
            </div>
          </div>

          <div className="min-w-[185px] sm:text-right print:min-w-[180px] print:text-right">
            <div className="mb-2 flex items-center gap-2 sm:justify-end print:mb-1.5 print:justify-end">
              {showStatus && (
                <span
                  className={`rounded-md border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${statusColor}`}
                >
                  {invoice.status}
                </span>
              )}
              <span className="text-[28px] font-extrabold tracking-wider text-[#073F32] leading-none print:text-[26px]">
                INVOICE
              </span>
            </div>

            <div className="rounded-lg border border-[#073F32]/15 border-r-4 border-r-[#FF791C] bg-[#F7F6F0] px-3 py-2 text-right print:px-2.5 print:py-1.5">
              <div className="flex justify-between gap-4 text-[10.5px] leading-relaxed">
                <span className="font-semibold text-[#5b6e68]">No. Invoice</span>
                <span className="font-bold text-[#073F32]">
                  {invoice.invoiceNumber}
                </span>
              </div>
              <div className="flex justify-between gap-4 text-[10.5px] leading-relaxed">
                <span className="font-semibold text-[#5b6e68]">Tanggal</span>
                <span className="font-bold text-[#073F32]">
                  {formatTanggalIndonesia(invoice.issueDate)}
                </span>
              </div>
              {invoice.dueDate && (
                <div className="flex justify-between gap-4 text-[10.5px] leading-relaxed">
                  <span className="font-semibold text-[#5b6e68]">
                    Jatuh Tempo
                  </span>
                  <span className="font-bold text-[#073F32]">
                    {formatTanggalIndonesia(invoice.dueDate)}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-4 text-[10.5px] leading-relaxed">
                <span className="font-semibold text-[#5b6e68]">Mata Uang</span>
                <span className="font-bold text-[#073F32]">IDR (Rupiah)</span>
              </div>
            </div>
          </div>
        </header>

        {/* Recipient & Project Summary */}
        <section className="my-5 flex flex-col justify-between gap-3.5 sm:flex-row print:my-3.5 print:flex-row print:gap-3">
          <div className="flex-1 rounded-[10px] border border-[#073F32]/15 border-l-4 border-l-[#073F32] bg-[#F7F6F0] px-4 py-3 print:px-3.5 print:py-2.5">
            <div className="mb-1 text-[9.5px] font-extrabold uppercase tracking-[0.09em] text-[#FF791C]">
              Ditujukan Kepada (Bill To)
            </div>
            <div className="mb-1 text-base font-extrabold text-[#073F32]">
              {invoice.clientName}
            </div>
            <div className="whitespace-pre-line text-[11.5px] leading-relaxed text-[#2f433d]">
              {invoice.clientAddress || "-"}
            </div>
            {invoice.clientPhone && (
              <div className="mt-1 text-[10.5px] font-semibold text-[#445852]">
                Telp/WA: {invoice.clientPhone}
              </div>
            )}
          </div>

          <div className="rounded-[10px] border border-[#073F32]/15 bg-white px-4 py-3 sm:w-[220px] print:w-[210px] print:px-3 print:py-2.5">
            <div className="mb-2">
              <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#677a74]">
                Kategori Pekerjaan
              </div>
              <div className="mt-0.5 text-[11.5px] font-bold text-[#073F32]">
                {invoice.projectCategory || "Jasa & Material Bangunan"}
              </div>
            </div>
            {invoice.projectVolumeSummary && (
              <div className="mb-2">
                <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#677a74]">
                  Volume / Keterangan
                </div>
                <div className="mt-0.5 text-[11.5px] font-bold text-[#073F32]">
                  {invoice.projectVolumeSummary}
                </div>
              </div>
            )}
            <div>
              <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#677a74]">
                Kontak Layanan
              </div>
              <div className="mt-0.5 text-[11.5px] font-bold text-[#073F32]">
                WA {BUSINESS_INFO.phoneDisplay}
              </div>
            </div>
          </div>
        </section>

        {/* Line Items Table */}
        <div className="overflow-hidden rounded-[10px] border border-[#073F32]/15">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#073F32] text-white">
                <th className="w-11 px-3 py-2.5 text-center text-[10.5px] font-bold uppercase tracking-wider">
                  No
                </th>
                <th className="px-3 py-2.5 text-left text-[10.5px] font-bold uppercase tracking-wider">
                  Uraian Pekerjaan / Barang
                </th>
                <th className="w-28 px-3 py-2.5 text-center text-[10.5px] font-bold uppercase tracking-wider">
                  Volume
                </th>
                <th className="w-32 px-3 py-2.5 text-right text-[10.5px] font-bold uppercase tracking-wider">
                  Harga Satuan
                </th>
                <th className="w-36 px-3 py-2.5 text-right text-[10.5px] font-bold uppercase tracking-wider">
                  Total Harga
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => {
                const lineTotal = Math.round(
                  (Number(item.qty) || 0) * (Number(item.unitPrice) || 0)
                );
                return (
                  <tr
                    key={item.id || idx}
                    className="border-b border-[#073F32]/10 even:bg-[#FAF9F5] last:border-b-0"
                  >
                    <td className="px-3 py-3 text-center align-top text-[11.5px] font-bold text-[#073F32] print:px-2.5 print:py-2">
                      {idx + 1}
                    </td>
                    <td className="px-3 py-3 align-top print:px-2.5 print:py-2">
                      <div className="text-[12.5px] font-bold text-[#073F32] print:text-[11.5px]">
                        {item.title}
                      </div>
                      {item.description && (
                        <div className="mt-0.5 text-[10.8px] leading-snug text-[#556963] print:text-[10px]">
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3 text-center align-top text-[11.5px] font-semibold tabular-nums whitespace-nowrap text-[#162722] print:px-2.5 print:py-2 print:text-[11px]">
                      {Number(item.qty).toLocaleString("id-ID")} {item.unit}
                    </td>
                    <td className="px-3 py-3 text-right align-top text-[11.5px] font-semibold tabular-nums whitespace-nowrap text-[#162722] print:px-2.5 print:py-2 print:text-[11px]">
                      {formatRupiahInvoice(item.unitPrice)}
                    </td>
                    <td className="px-3 py-3 text-right align-top text-[11.5px] font-extrabold tabular-nums whitespace-nowrap text-[#073F32] print:px-2.5 print:py-2 print:text-[11px]">
                      {formatRupiahInvoice(lineTotal)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary & Terbilang */}
        <section className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start print:mt-3.5 print:flex-row print:items-start print:gap-4">
          <div className="flex-1 space-y-2.5 print:space-y-2">
            <div className="rounded-lg border border-[#073F32]/15 bg-[#F7F6F0] px-3.5 py-2 print:px-3 print:py-1.5">
              <div className="mb-1 text-[9.5px] font-extrabold uppercase tracking-wider text-[#073F32]">
                Terbilang
              </div>
              <div className="text-[11.5px] font-bold italic text-[#073F32]">
                # {terbilangRupiah(finalTotal)} #
              </div>
            </div>

            {bankLines.length > 0 && (
              <div className="rounded-lg border border-[#073F32]/15 border-l-4 border-l-[#FF791C] bg-white px-3.5 py-2.5 text-[10.5px] leading-relaxed text-[#2f433d]">
                <div className="mb-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-[#073F32]">
                  Rekening Pembayaran / Transfer
                </div>
                {bankLines.map((line, i) => (
                  <div key={i} className="font-bold text-[#073F32]">
                    {line}
                  </div>
                ))}
              </div>
            )}

            {noteLines.length > 0 && (
              <div className="pl-0.5 text-[10.5px] leading-relaxed text-[#4f645e]">
                <strong className="text-[#073F32]">
                  Keterangan &amp; Konfirmasi Pembayaran:
                </strong>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {noteLines.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="w-full shrink-0 sm:w-[265px] print:w-[245px]">
            <div className="flex items-center justify-between border-b border-[#073F32]/15 px-3 py-2 text-[11.5px] text-[#445852] print:py-1.5">
              <span>Subtotal ({invoice.items.length} Item)</span>
              <span className="font-bold tabular-nums text-[#073F32]">
                {formatRupiahInvoice(subtotal)}
              </span>
            </div>

            {dpAmount > 0 && (
              <div className="flex items-center justify-between border-b border-[#073F32]/15 px-3 py-2 text-[11.5px] text-[#445852] print:py-1.5">
                <span>Uang Muka / DP</span>
                <span className="font-bold tabular-nums text-[#FF791C]">
                  - {formatRupiahInvoice(dpAmount)}
                </span>
              </div>
            )}

            <div className="mt-2 flex items-center justify-between gap-2 rounded-[10px] border-b-4 border-b-[#FF791C] bg-[#073F32] px-4 py-3 text-white print:mt-1.5 print:px-3.5 print:py-2.5">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-white/90">
                {dpAmount > 0 && dpAmount < subtotal
                  ? "Sisa Tagihan"
                  : "Total Tagihan"}
              </span>
              <span className="whitespace-nowrap text-lg font-extrabold tabular-nums text-white print:text-base">
                {formatRupiahInvoice(finalTotal)}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Signature & Footer */}
      <div className="mt-6 print:mt-5">
        <div className="mb-4 flex items-end justify-between gap-4 print:mb-3">
          <div className="w-[45%] max-w-[210px] text-center text-[11px] text-[#4f645e]">
            <div>Diterima / Disetujui Oleh,</div>
            <div className="h-[44px] print:h-[36px]" />
            <div className="border-t border-[#073F32]/25 pt-1.5 text-xs font-extrabold text-[#073F32]">
              {invoice.clientName}
            </div>
            <div className="mt-0.5 text-[10px] text-[#5b6e68]">Pihak Pemesan</div>
          </div>

          <div className="w-[48%] max-w-[230px] text-center text-[11px] text-[#2f433d]">
            <div>Pontianak, {formatTanggalIndonesia(invoice.issueDate)}</div>
            <div>Hormat Kami,</div>
            <div className="flex h-[44px] items-center justify-center print:h-[36px]">
              <span className="inline-flex items-center rounded-full border border-dashed border-[#073F32]/30 px-3 py-1 text-[9.5px] font-bold tracking-wider text-[#073F32]/60">
                TUKANG PONTIANAK
              </span>
            </div>
            <div className="border-t border-[#073F32]/25 pt-1.5 text-xs font-extrabold text-[#073F32]">
              TukangPontianak
            </div>
            <div className="mt-0.5 text-[10px] text-[#5b6e68]">
              tukangpontianak.biz.id &bull; {BUSINESS_INFO.phoneDisplay}
            </div>
          </div>
        </div>

        <footer className="flex flex-col justify-between gap-1 border-t border-[#073F32]/15 pt-2 text-[9.5px] text-[#5b6e68] sm:flex-row print:flex-row print:pt-1.5">
          <span>
            TukangPontianak &mdash; {BUSINESS_INFO.streetAddress}, Sungai
            Bangkong, Pontianak Kota
          </span>
          <span>Terima kasih atas kepercayaan Anda</span>
        </footer>
      </div>
    </article>
  );
}
