export const INVOICE_STATUSES = ["Belum Lunas", "DP", "Lunas"] as const;
export type InvoiceStatus = (typeof INVOICE_STATUSES)[number];

export interface InvoiceItem {
  id: string;
  title: string;
  description: string;
  qty: number;
  unit: string;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  issueDate: string; // YYYY-MM-DD
  dueDate?: string;
  status: InvoiceStatus;
  clientName: string;
  clientAddress: string;
  clientPhone?: string;
  projectCategory?: string;
  projectVolumeSummary?: string;
  items: InvoiceItem[];
  dpAmount?: number;
  bankInfo?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export function formatRupiahInvoice(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `Rp ${safe.toLocaleString("id-ID")}`;
}

export function calcInvoiceSubtotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => {
    const qty = Number(item.qty) || 0;
    const price = Number(item.unitPrice) || 0;
    return sum + Math.round(qty * price);
  }, 0);
}

export function formatTanggalIndonesia(isoDate: string): string {
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate || "");
  if (!match) return isoDate || "-";
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = months[monthIdx] || match[2];
  return `${day} ${monthName} ${year}`;
}

function terbilangSegment(n: number): string {
  const satuan = [
    "",
    "Satu",
    "Dua",
    "Tiga",
    "Empat",
    "Lima",
    "Enam",
    "Tujuh",
    "Delapan",
    "Sembilan",
    "Sepuluh",
    "Sebelas",
  ];
  const num = Math.floor(n);
  if (num < 12) return satuan[num];
  if (num < 20) return `${terbilangSegment(num - 10)} Belas`;
  if (num < 100) {
    const puluh = Math.floor(num / 10);
    const sisa = num % 10;
    return `${satuan[puluh]} Puluh${sisa ? ` ${terbilangSegment(sisa)}` : ""}`;
  }
  if (num < 200) {
    const sisa = num - 100;
    return `Seratus${sisa ? ` ${terbilangSegment(sisa)}` : ""}`;
  }
  if (num < 1000) {
    const ratus = Math.floor(num / 100);
    const sisa = num % 100;
    return `${satuan[ratus]} Ratus${sisa ? ` ${terbilangSegment(sisa)}` : ""}`;
  }
  if (num < 2000) {
    const sisa = num - 1000;
    return `Seribu${sisa ? ` ${terbilangSegment(sisa)}` : ""}`;
  }
  if (num < 1_000_000) {
    const ribu = Math.floor(num / 1000);
    const sisa = num % 1000;
    return `${terbilangSegment(ribu)} Ribu${sisa ? ` ${terbilangSegment(sisa)}` : ""}`;
  }
  if (num < 1_000_000_000) {
    const juta = Math.floor(num / 1_000_000);
    const sisa = num % 1_000_000;
    return `${terbilangSegment(juta)} Juta${sisa ? ` ${terbilangSegment(sisa)}` : ""}`;
  }
  if (num < 1_000_000_000_000) {
    const miliar = Math.floor(num / 1_000_000_000);
    const sisa = num % 1_000_000_000;
    return `${terbilangSegment(miliar)} Miliar${sisa ? ` ${terbilangSegment(sisa)}` : ""}`;
  }
  return "";
}

export function terbilangRupiah(amount: number): string {
  const num = Math.max(0, Math.round(Number(amount) || 0));
  if (num === 0) return "Nol Rupiah";
  return `${terbilangSegment(num).replace(/\s+/g, " ").trim()} Rupiah`;
}

export const DEFAULT_BANK_INFO =
  "Bank BCA - 5125078653\na.n. Nahel Al Fath Ichida";

export const DEFAULT_INVOICES: Invoice[] = [
  {
    id: "inv-harapan-bunda-005",
    invoiceNumber: "INV/TP/2026/12/005",
    issueDate: "2026-12-23",
    status: "Belum Lunas",
    clientName: "TB. Harapan Bunda",
    clientAddress: "Jalan Petani, Pontianak",
    projectCategory: "Pengadaan Material Semen",
    projectVolumeSummary: "50 Sak (50 kg)",
    items: [
      {
        id: "item-semen-conch-1",
        title: "Semen Conch PCC 50 kg",
        description: "Semen Portland Komposit (PCC) Conch SNI kemasan 50 kg",
        qty: 50,
        unit: "Sak",
        unitPrice: 98000,
      },
    ],
    dpAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Rincian di atas mencakup pengadaan 50 sak Semen Conch PCC kemasan 50 kg.\nKonfirmasi pembayaran & koordinasi pengiriman dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
    createdAt: "2026-12-23T03:11:49.000Z",
    updatedAt: "2026-12-23T03:11:49.000Z",
  },
  {
    id: "inv-ecosolusindo-002",
    invoiceNumber: "INV/TP/2026/12/002",
    issueDate: "2026-12-16",
    status: "Belum Lunas",
    clientName: "PT. SAINS TEKNIK ECOSOLUSINDO",
    clientAddress:
      "Jl. Raya Pondok Gede No. 17 RT.002/RW.002, Dukuh,\nKramat Jati - Jakarta Timur 13550",
    projectCategory: "Galian Pondasi",
    projectVolumeSummary: "16 Lubang Pondasi (1 Paket)",
    items: [
      {
        id: "item-gali-pondasi-1",
        title: "Paket Jasa Gali Lubang Pondasi",
        description: "Pekerjaan galian tanah untuk 16 titik lubang pondasi",
        qty: 1,
        unit: "Paket",
        unitPrice: 3000000,
      },
    ],
    dpAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Rincian di atas mencakup paket pekerjaan jasa galian untuk 16 titik lubang pondasi.\nKonfirmasi pembayaran & koordinasi teknis lapangan dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
    createdAt: "2026-12-16T15:59:58.000Z",
    updatedAt: "2026-12-16T15:59:58.000Z",
  },
  {
    id: "inv-ecosolusindo-001",
    invoiceNumber: "INV/TP/2026/12/001",
    issueDate: "2026-12-13",
    status: "Belum Lunas",
    clientName: "PT. SAINS TEKNIK ECOSOLUSINDO",
    clientAddress:
      "Jl. Raya Pondok Gede No. 17 RT.002/RW.002, Dukuh,\nKramat Jati - Jakarta Timur 13550",
    projectCategory: "Pancang & Material Cerucuk",
    projectVolumeSummary: "256 Batang (Panjang 4 m)",
    items: [
      {
        id: "item-pancang-1",
        title: "Jasa Pancang Cerucuk",
        description: "1 paket (256 batang, panjang 4 meter)",
        qty: 1,
        unit: "Paket",
        unitPrice: 5600000,
      },
      {
        id: "item-cerucuk-2",
        title: "Cerucuk Jumbo 4 Meter",
        description: "Pengadaan kayu cerucuk jumbo ukuran 4 meter",
        qty: 256,
        unit: "Batang",
        unitPrice: 17000,
      },
    ],
    dpAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Rincian di atas mencakup jasa pemancangan (1 paket / 256 batang) serta pengadaan 256 batang kayu cerucuk jumbo panjang 4 meter.\nKonfirmasi pembayaran & koordinasi teknis lapangan dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
    createdAt: "2026-12-13T13:36:47.000Z",
    updatedAt: "2026-12-13T13:36:47.000Z",
  },
];
