export type ProductCategory =
  | "Pondasi & Gambut"
  | "Beton & Besi"
  | "Dinding & Atap"
  | "Kanopi & Pagar"
  | "Finishing & Cat"
  | "Lainnya";

export type ProductStatus = "Tersedia" | "Pre-Order" | "Habis";

export interface ProductVariant {
  id: string;
  label: string;
  spec: string;
  price: number;
}

export interface MaterialProduct {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  status: ProductStatus;
  description: string;
  imageUrl: string;
  featured: boolean;
  seoSlug?: string;
  variants?: ProductVariant[];
  updatedAt: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Pondasi & Gambut",
  "Beton & Besi",
  "Dinding & Atap",
  "Kanopi & Pagar",
  "Finishing & Cat",
  "Lainnya",
];

export const PRODUCT_STATUSES: ProductStatus[] = [
  "Tersedia",
  "Pre-Order",
  "Habis",
];

export const DEFAULT_PRODUCTS: MaterialProduct[] = [
  {
    id: "prod-besi-6-polos",
    slug: "besi-beton-6-polos-sni",
    name: "Besi Beton 6 Polos SNI",
    category: "Beton & Besi",
    price: 22000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 6 polos untuk cincin begel, kolom praktis, dan tulangan ringan. Pilih varian merek & ukuran fisik.",
    imageUrl: "/images/materials/besi-polos.jpg",
    featured: true,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      { id: "6-tm", label: "6 TM", spec: "Panjang 11 meter", price: 22000 },
      { id: "6-sgs", label: "6 SGS", spec: "Fisik 5,3 mm", price: 29000 },
      { id: "6-tj", label: "6 TJ", spec: "Fisik 5,5 mm", price: 31000 },
      {
        id: "6-sertifikat",
        label: "6 SERTIFIKAT",
        spec: "Fisik 5,8 mm",
        price: 35500,
      },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-8-polos",
    slug: "besi-beton-8-polos-sni",
    name: "Besi Beton 8 Polos SNI",
    category: "Beton & Besi",
    price: 38000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 8 polos untuk begel sloof, kolom praktis, dan tulangan lantai. Tersedia berbagai ukuran fisik SNI.",
    imageUrl: "/images/materials/besi-polos.jpg",
    featured: true,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      { id: "8-kes", label: "8 KES", spec: "Fisik 6,5 mm", price: 38000 },
      { id: "8-gsi", label: "8 GSI", spec: "Fisik 6,7 mm", price: 39000 },
      { id: "8-kps", label: "8 KPS", spec: "Fisik 7,0 mm", price: 43000 },
      { id: "8-tji", label: "8 TJI", spec: "Fisik 7,3 mm", price: 45000 },
      { id: "8-tj", label: "8 TJ", spec: "Fisik 7,5 mm", price: 46000 },
      { id: "8-serti", label: "8 SERTI", spec: "Fisik 7,8 mm", price: 55500 },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-10-polos",
    slug: "besi-beton-10-polos-sni",
    name: "Besi Beton 10 Polos SNI",
    category: "Beton & Besi",
    price: 57000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 10 polos untuk tulangan utama rumah 1 lantai, sloof, kolom, dan ring balk.",
    imageUrl: "/images/materials/besi-polos.jpg",
    featured: true,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      { id: "10p-gbu", label: "10 GBU", spec: "Fisik 8,5 mm", price: 57000 },
      { id: "10p-kps", label: "10 KPS", spec: "Fisik 9,0 mm", price: 64000 },
      { id: "10p-tji", label: "10 TJI", spec: "Fisik 9,3 mm", price: 68000 },
      { id: "10p-tj", label: "10 TJ", spec: "Fisik 9,5 mm", price: 69000 },
      { id: "10p-serti", label: "10 SERTI", spec: "Fisik 9,8 mm", price: 84500 },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-10-ulir",
    slug: "besi-beton-10-ulir-sni",
    name: "Besi Beton 10 Ulir SNI",
    category: "Beton & Besi",
    price: 57500,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 10 ulir dengan daya ikat beton lebih tinggi untuk pondasi cakar ayam, sloof, dan dak lantai.",
    imageUrl: "/images/materials/besi-ulir.jpg",
    featured: true,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      { id: "10u-gbu", label: "10 GBU", spec: "Fisik 8,5 mm", price: 57500 },
      { id: "10u-pci", label: "10 PCI", spec: "Fisik 9,2 mm", price: 63000 },
      { id: "10u-tj", label: "10 TJ", spec: "Fisik 9,5 mm", price: 69500 },
      { id: "10u-serti", label: "10 SERTI", spec: "Fisik 9,8 mm", price: 85000 },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-12-polos",
    slug: "besi-beton-12-polos-sni",
    name: "Besi Beton 12 Polos SNI",
    category: "Beton & Besi",
    price: 94000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 12 polos untuk struktur kolom utama, balok lantai 2, dan tapak cakar ayam berat.",
    imageUrl: "/images/materials/besi-polos.jpg",
    featured: true,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      { id: "12p-kps", label: "12 KPS", spec: "Fisik 11,0 mm", price: 94000 },
      { id: "12p-tj", label: "12 TJ", spec: "Fisik 11,5 mm", price: 100000 },
      {
        id: "12p-serti",
        label: "12 SERTI",
        spec: "Fisik 11,8 mm",
        price: 122000,
      },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-13-ulir",
    slug: "besi-beton-13-ulir-sni",
    name: "Besi Beton 13 Ulir SNI",
    category: "Beton & Besi",
    price: 90000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 13 ulir pilihan utama kontraktor rumah 2 lantai dan ruko di Pontianak.",
    imageUrl: "/images/materials/besi-ulir.jpg",
    featured: true,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      { id: "13u-gbu", label: "13 GBU", spec: "Fisik 11,5 mm", price: 90000 },
      {
        id: "13u-semar",
        label: "13 SEMAR",
        spec: "Fisik 11,8 mm",
        price: 99000,
      },
      {
        id: "13u-smty",
        label: "13 SMTY",
        spec: "Fisik 12,0 mm",
        price: 100000,
      },
      { id: "13u-tji", label: "13 TJI", spec: "Fisik 12,3 mm", price: 113000 },
      { id: "13u-tj", label: "13 TJ", spec: "Fisik 12,5 mm", price: 115000 },
      {
        id: "13u-serti",
        label: "13 SERTI",
        spec: "Fisik 12,8 mm",
        price: 143000,
      },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-16-ulir",
    slug: "besi-beton-16-ulir-sni",
    name: "Besi Beton 16 Ulir SNI",
    category: "Beton & Besi",
    price: 155000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 16 ulir beban berat untuk kolom ruko 2–3 lantai, balok bentang lebar, dan pondasi berat.",
    imageUrl: "/images/materials/besi-ulir.jpg",
    featured: false,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      { id: "16u-mbs", label: "16 MBS", spec: "Fisik 14,0 mm", price: 155000 },
      { id: "16u-tj", label: "16 TJ", spec: "Fisik 15,5 mm", price: 173000 },
      {
        id: "16u-serti",
        label: "16 SERTI",
        spec: "Fisik 15,8 mm",
        price: 213000,
      },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-19-ulir",
    slug: "besi-beton-19-ulir-sni",
    name: "Besi Beton 19 Ulir SNI",
    category: "Beton & Besi",
    price: 246000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 19 ulir untuk struktur komersial, gudang, ruko bertingkat, dan balok induk.",
    imageUrl: "/images/materials/besi-ulir.jpg",
    featured: false,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      {
        id: "19u-tj",
        label: "19 TJ Ulir",
        spec: "Fisik 18,5 mm",
        price: 246000,
      },
      {
        id: "19u-serti",
        label: "19 SERTI",
        spec: "Fisik 18,8 mm",
        price: 298000,
      },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-22-ulir",
    slug: "besi-beton-22-ulir-sni",
    name: "Besi Beton 22 Ulir SNI",
    category: "Beton & Besi",
    price: 415000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 22 ulir sertifikat SNI untuk proyek gedung bertingkat, bore pile, dan konstruksi berat.",
    imageUrl: "/images/materials/besi-ulir.jpg",
    featured: false,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      {
        id: "22u-serti",
        label: "22 SERTI",
        spec: "Fisik 21,8 mm",
        price: 415000,
      },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-25-ulir",
    slug: "besi-beton-25-ulir-sni",
    name: "Besi Beton 25 Ulir SNI",
    category: "Beton & Besi",
    price: 540000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton 25 ulir sertifikat SNI kapasitas tinggi untuk pondasi dalam, kolom utama bangunan besar.",
    imageUrl: "/images/materials/besi-ulir.jpg",
    featured: false,
    seoSlug: "beli-besi-beton-pontianak",
    variants: [
      {
        id: "25u-serti",
        label: "25 SERTI",
        spec: "Fisik 24,8 mm",
        price: 540000,
      },
    ],
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-cerucuk",
    slug: "kayu-cerucuk-galam-belian",
    name: "Kayu Cerucuk Lokal",
    category: "Pondasi & Gambut",
    price: 7000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Kayu cerucuk lokal untuk perkuatan pondasi cakar ayam di tanah gambut Pontianak & Kubu Raya. Tersedia ukuran 5/7, 8/10, 10/12, Jumbo, dan S. Jumbo A.",
    imageUrl: "/images/materials/kayu-cerucuk.jpg",
    featured: true,
    seoSlug: "jual-kayu-cerucuk-pontianak",
    variants: [
      { id: "cerucuk-5-7", label: "5/7", spec: "Cerucuk Lokal 5/7", price: 7000 },
      { id: "cerucuk-8-10", label: "8/10", spec: "Cerucuk Lokal 8/10", price: 8500 },
      { id: "cerucuk-10-12", label: "10/12", spec: "Cerucuk Lokal 10/12", price: 11000 },
      { id: "cerucuk-jumbo", label: "Jumbo", spec: "Cerucuk Lokal Jumbo", price: 15000 },
      { id: "cerucuk-super-jumbo-a", label: "S. Jumbo A", spec: "Cerucuk Lokal S. Jumbo A", price: 19000 },
    ],
    updatedAt: "2026-12-19T14:53:42.000Z",
  },
  {
    id: "prod-tanah-timbun",
    slug: "tanah-timbun-pasir-urug",
    name: "Tanah Timbun / Pasir Urug",
    category: "Pondasi & Gambut",
    price: 350000,
    unit: "rit",
    status: "Tersedia",
    description:
      "Pengadaan tanah timbun laterit dan pasir urug per rit dump truck untuk meninggikan kavling dan lantai rumah bebas genangan.",
    imageUrl: "/images/materials/tanah-timbun.jpg",
    featured: false,
    seoSlug: "jual-tanah-timbun-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-pasir",
    slug: "pasir-cor-dan-pasang",
    name: "Pasir Cor & Pasir Pasang",
    category: "Beton & Besi",
    price: 280000,
    unit: "m³",
    status: "Tersedia",
    description:
      "Pasir bersih minim lumpur dengan takaran kubikasi jelas, cocok untuk cor sloof, tapak cakar ayam, dan plesteran dinding.",
    imageUrl: "/images/materials/pasir-cor.jpg",
    featured: true,
    seoSlug: "beli-pasir-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-batu-split",
    slug: "batu-split-koral-cor",
    name: "Batu Split / Koral Cor (1–2 & 2–3)",
    category: "Beton & Besi",
    price: 480000,
    unit: "m³",
    status: "Tersedia",
    description:
      "Batu pecah mesin keras ukuran 1–2 cm dan 2–3 cm untuk mutu beton struktur rumah dan ruko bertingkat.",
    imageUrl: "/images/materials/batu-split.jpg",
    featured: true,
    seoSlug: "beli-batu-split-koral-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-semen",
    slug: "semen-portland-50kg",
    name: "Semen Conch PCC (50 kg)",
    category: "Beton & Besi",
    price: 101000,
    unit: "sak",
    status: "Pre-Order",
    description:
      "Semen Portland Komposit (PCC) Conch SNI 15-7064-2004 kemasan 50 kg. Tersedia via Form Pre-Order untuk cor beton, pasangan dinding, serta plester aci.",
    imageUrl: "/images/materials/semen.jpg",
    featured: true,
    seoSlug: "beli-semen-pontianak",
    updatedAt: "2026-12-28T07:42:56.000Z",
  },
  {
    id: "prod-kawat-paku",
    slug: "kawat-bendrat-dan-paku",
    name: "Kawat Bendrat & Paku Bekisting",
    category: "Beton & Besi",
    price: 26000,
    unit: "kg",
    status: "Tersedia",
    description:
      "Kawat pengikat rangka besi beton dan paku kayu berbagai ukuran (5 cm, 7 cm, 10 cm).",
    imageUrl: "/images/materials/kawat-paku.jpg",
    featured: false,
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-papan-mal",
    slug: "papan-mal-bekisting",
    name: "Papan Mal / Bekisting Cor",
    category: "Beton & Besi",
    price: 32000,
    unit: "lembar",
    status: "Tersedia",
    description:
      "Papan bekisting untuk cetakan cor sloof, kolom, dan ring balk di lapangan.",
    imageUrl: "/images/materials/papan-mal.jpg",
    featured: false,
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-batako-hebel",
    slug: "batako-dan-bata-ringan-hebel",
    name: "Batako Press / Bata Ringan (Hebel)",
    category: "Dinding & Atap",
    price: 4200,
    unit: "buah",
    status: "Tersedia",
    description:
      "Material dinding ringan dan presisi yang ideal untuk mengurangi beban struktur di atas tanah gambut Pontianak.",
    imageUrl: "/images/materials/batako.jpg",
    featured: true,
    seoSlug: "beli-batako-hebel-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-baja-ringan",
    slug: "rangka-atap-baja-ringan-spandek",
    name: "Rangka Baja Ringan + Atap Spandek",
    category: "Dinding & Atap",
    price: 285000,
    unit: "m²",
    status: "Tersedia",
    description:
      "Paket rangka atap baja ringan kanal C + reng berikut penutup atap spandek/metal anti karat dan anti rayap.",
    imageUrl: "/images/materials/baja-ringan.jpg",
    featured: false,
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-kanopi-cordoba",
    slug: "kanopi-cordoba",
    name: "Kanopi Cordoba",
    category: "Kanopi & Pagar",
    price: 425000,
    unit: "m²",
    status: "Tersedia",
    description:
      "Kanopi model Cordoba rangka besi hollow hitam kokoh dengan lis talang bertingkat rapi dan pipa pembuangan air. Melayani survei ukur & pasang di Pontianak & Kubu Raya.",
    imageUrl: "/images/materials/kanopi-cordoba.jpg",
    featured: true,
    seoSlug: "kanopi-cordoba-pontianak",
    updatedAt: "2026-12-28T07:21:55.000Z",
  },
  {
    id: "prod-kanopi-cremona",
    slug: "kanopi-cremona",
    name: "Kanopi Cremona",
    category: "Kanopi & Pagar",
    price: 375000,
    unit: "m²",
    status: "Tersedia",
    description:
      "Kanopi model Cremona rangka truss besi hollow motif segitiga/zig-zag yang kuat dan minimalis. Cocok untuk carport & teras rumah di Pontianak & Kubu Raya.",
    imageUrl: "/images/materials/kanopi-cremona.jpg",
    featured: true,
    seoSlug: "kanopi-cremona-pontianak",
    updatedAt: "2026-12-28T07:21:55.000Z",
  },
  {
    id: "prod-pagar-minimalis-modern",
    slug: "pagar-minimalis-modern",
    name: "Pagar Minimalis Modern",
    category: "Kanopi & Pagar",
    price: 725000,
    unit: "m",
    status: "Tersedia",
    description:
      "Pagar besi geser (sliding) minimalis modern kombinasi expanded metal dan panel bawah doff hitam elegan, lengkap dengan pintu akses dan rel.",
    imageUrl: "/images/materials/pagar-minimalis-modern.jpg",
    featured: true,
    seoSlug: "pagar-minimalis-pontianak",
    updatedAt: "2026-12-28T07:21:55.000Z",
  },
];
