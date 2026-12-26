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
  profitAmount?: number;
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
    id: "inv-74d45b64",
    invoiceNumber: "INV/TP/2026/12/007",
    issueDate: "2026-12-24",
    status: "Belum Lunas",
    clientName: "PT. SAINS TEKNIK ECOSOLUSINDO",
    clientAddress:
      "Jl. Raya Pondok Gede No. 17 RT.002/RW.002, Dukuh,\nKramat Jati - Jakarta Timur 13550",
    projectCategory: "Pekerjaan Konstruksi & Material",
    items: [
      {
        id: "item-1798086965996-zii8",
        title: "Jasa Pancang Cerucuk",
        description: "Pancang 200 batang",
        qty: 1,
        unit: "Paket",
        unitPrice: 5200000,
      },
    ],
    dpAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Konfirmasi pembayaran & koordinasi teknis lapangan dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
    createdAt: "2026-12-24T04:36:46.628Z",
    updatedAt: "2026-12-24T04:36:46.628Z",
  },
  {
    id: "inv-8e0fe71f",
    invoiceNumber: "INV/TP/2026/12/006",
    issueDate: "2026-12-23",
    status: "Lunas",
    clientName: "RHEINA AMALIA",
    clientAddress: "QHULA QHULA TANRAY",
    projectCategory: "Pekerjaan Konstruksi & Material",
    items: [
      {
        id: "item-1798036408013-v7n2",
        title: "TANAH MERAH",
        description: "",
        qty: 4,
        unit: "PICK UP",
        unitPrice: 375000,
      },
    ],
    dpAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Konfirmasi pembayaran & koordinasi teknis lapangan dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
    createdAt: "2026-12-23T14:34:11.098Z",
    updatedAt: "2026-12-23T14:34:11.098Z",
  },
  {
    id: "inv-386e055a",
    invoiceNumber: "INV/TP/2026/12/005",
    issueDate: "2026-12-23",
    status: "Lunas",
    clientName: "TB HARAPAN DOA BUNDA",
    clientAddress: "JALAN PETANI TOKO BANGUNAN",
    projectCategory: "SEMEN",
    items: [
      {
        id: "item-1798036290125-3v2d",
        title: "SEMEN CONCH 50 KG",
        description: "",
        qty: 150,
        unit: "SAK",
        unitPrice: 98000,
      },
    ],
    dpAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Konfirmasi pembayaran & koordinasi teknis lapangan dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
    createdAt: "2026-12-23T14:32:28.043Z",
    updatedAt: "2026-12-23T14:32:28.043Z",
  },
  {
    id: "inv-cfbd8317",
    invoiceNumber: "INV/TP/2026/12/004",
    issueDate: "2026-12-22",
    status: "Lunas",
    clientName: "Wildan Habibie",
    clientAddress: "TB Kelantan dan Kalimas",
    projectCategory: "Material Bangunan",
    projectVolumeSummary: "150 Sak Semen Conch",
    items: [
      {
        id: "item-semen-conch-1",
        title: "Semen Conch",
        description: "Semen Conch (harga Rp 99.000/sak)",
        qty: 65,
        unit: "Sak",
        unitPrice: 99000,
      },
      {
        id: "item-semen-conch-2",
        title: "Semen Conch",
        description: "Semen Conch (harga Rp 98.000/sak)",
        qty: 85,
        unit: "Sak",
        unitPrice: 98000,
      },
    ],
    dpAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Rincian di atas mencakup total 150 sak Semen Conch (75 sak x Rp 99.000 dan 75 sak x Rp 98.000).\nKonfirmasi pembayaran & koordinasi teknis lapangan dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
    createdAt: "2026-12-22T11:44:35.352Z",
    updatedAt: "2026-12-23T14:32:52.800Z",
  },
  {
    id: "inv-d76f8369",
    invoiceNumber: "INV/TP/2026/12/003",
    issueDate: "2026-12-22",
    status: "Lunas",
    clientName: "Desika",
    clientAddress: "Komplek Taman Qhula Qhala, Parit Mayor, Tanjung Raya 2",
    clientPhone: "08550570107",
    projectCategory: "Pengadaan Material",
    projectVolumeSummary: "1 Pick Up Pasir & 1 Pick Up Tanah",
    items: [
      {
        id: "item-pasir-1",
        title: "Pasir",
        description: "Pembelian pasir 1 pick up",
        qty: 1,
        unit: "Pick Up",
        unitPrice: 300000,
      },
      {
        id: "item-tanah-2",
        title: "Tanah",
        description: "Pembelian tanah 1 pick up",
        qty: 1,
        unit: "Pick Up",
        unitPrice: 375000,
      },
    ],
    dpAmount: 0,
    bankInfo: DEFAULT_BANK_INFO,
    notes:
      "Rincian di atas mencakup pengadaan 1 pick up pasir dan 1 pick up tanah.\nKonfirmasi pembayaran & koordinasi teknis lapangan dapat melalui WhatsApp resmi TukangPontianak di 0896-1932-0345.",
    createdAt: "2026-12-22T06:04:14.024Z",
    updatedAt: "2026-12-23T14:33:00.502Z",
  },
  {
    id: "inv-ecosolusindo-002",
    invoiceNumber: "INV/TP/2026/12/002",
    issueDate: "2026-12-16",
    status: "Lunas",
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
    updatedAt: "2026-12-23T14:33:06.224Z",
  },
  {
    id: "inv-ecosolusindo-001",
    invoiceNumber: "INV/TP/2026/12/001",
    issueDate: "2026-12-13",
    status: "Lunas",
    clientName: "PT. SAINS TEKNIK ECOSOLUSINDO",
    clientAddress:
      "Jl. Raya Pondok Gede No. 17 RT.002/RW.002, Dukuh,\nKramat Jati - Jakarta Timur 13550",
    projectCategory: "Pancang & Material Cerucuk",
    projectVolumeSummary: "256 Batang (Panjang 4 m)",
    items: [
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
    updatedAt: "2026-12-24T04:35:30.447Z",
  },
];
