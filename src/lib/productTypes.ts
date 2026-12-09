export type ProductCategory =
  | "Pondasi & Gambut"
  | "Beton & Besi"
  | "Dinding & Atap"
  | "Finishing & Cat"
  | "Lainnya";

export type ProductStatus = "Tersedia" | "Pre-Order" | "Habis";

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
  updatedAt: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Pondasi & Gambut",
  "Beton & Besi",
  "Dinding & Atap",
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
    id: "prod-cerucuk",
    slug: "kayu-cerucuk-galam-belian",
    name: "Kayu Cerucuk (Galam / Belian 4m)",
    category: "Pondasi & Gambut",
    price: 28000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Tiang pancang kayu galam/belian panjang 4 meter untuk perkuatan pondasi cakar ayam di tanah gambut Pontianak & Kubu Raya.",
    imageUrl: "",
    featured: true,
    seoSlug: "jual-kayu-cerucuk-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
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
    imageUrl: "",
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
    imageUrl: "",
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
    imageUrl: "",
    featured: true,
    seoSlug: "beli-batu-split-koral-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-semen",
    slug: "semen-portland-50kg",
    name: "Semen Portland (50 kg)",
    category: "Beton & Besi",
    price: 72000,
    unit: "sak",
    status: "Tersedia",
    description:
      "Semen Portland kemasan 50 kg stok selalu baru dan kering untuk cor beton, pasangan dinding, serta plester aci.",
    imageUrl: "",
    featured: true,
    seoSlug: "beli-semen-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-utama",
    slug: "besi-beton-utama-10-12",
    name: "Besi Beton Utama SNI (Ø10 / Ø12)",
    category: "Beton & Besi",
    price: 105000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton panjang 12 meter berstandar SNI untuk tulangan utama tapak cakar ayam, balok sloof, kolom, dan dak lantai.",
    imageUrl: "",
    featured: true,
    seoSlug: "beli-besi-beton-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
  {
    id: "prod-besi-begel",
    slug: "besi-begel-cincin-6-8",
    name: "Besi Begel / Cincin (Ø6 / Ø8)",
    category: "Beton & Besi",
    price: 52000,
    unit: "batang",
    status: "Tersedia",
    description:
      "Besi beton polos Ø6 / Ø8 panjang 12 meter untuk cincin begel pengikat tulangan sloof dan kolom praktis.",
    imageUrl: "",
    featured: false,
    seoSlug: "beli-besi-beton-pontianak",
    updatedAt: "2026-12-09T00:00:00.000Z",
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
    imageUrl: "",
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
    imageUrl: "",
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
    imageUrl: "",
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
    imageUrl: "",
    featured: false,
    updatedAt: "2026-12-09T00:00:00.000Z",
  },
];
