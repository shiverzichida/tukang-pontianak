export const WA_NUMBER = "6289619320345";

export function getWaLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface ServiceCategory {
  id: string;
  name: string;
  shortDesc: string;
  priceEstimate: string;
  iconName:
    | "home"
    | "hammer"
    | "brick"
    | "zap"
    | "droplets"
    | "paintbrush"
    | "layers"
    | "umbrella"
    | "grid"
    | "wrench";
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "bangun-rumah",
    name: "Bangun Rumah",
    shortDesc: "Pembangunan rumah baru dari nol hingga terima kunci dengan RAB jelas.",
    priceEstimate: "Mulai Rp3,5 jt / m²",
    iconName: "home",
  },
  {
    id: "renovasi-rumah",
    name: "Renovasi Rumah",
    shortDesc: "Renovasi dapur, kamar mandi, tambah ruangan, atau perombakan total.",
    priceEstimate: "Mulai Rp2,8 jt / m²",
    iconName: "hammer",
  },
  {
    id: "tukang-bangunan",
    name: "Tukang Bangunan",
    shortDesc: "Pekerjaan harian atau borongan untuk tembok, pondasi, plester & aci.",
    priceEstimate: "Rp150rb – Rp250rb / hari",
    iconName: "brick",
  },
  {
    id: "tukang-listrik",
    name: "Tukang Listrik",
    shortDesc: "Instalasi titik lampu, stop kontak, panel MCB, dan perbaikan korsleting.",
    priceEstimate: "Mulai Rp150rb / titik",
    iconName: "zap",
  },
  {
    id: "tukang-plumbing",
    name: "Tukang Plumbing",
    shortDesc: "Perbaikan pipa bocor, saluran mampet, pasang pompa air & tandon.",
    priceEstimate: "Mulai Rp150rb / kunjungan",
    iconName: "droplets",
  },
  {
    id: "cat-finishing",
    name: "Cat & Finishing",
    shortDesc: "Pengecatan interior, eksterior, pelapisan waterproof, dan plamir rapi.",
    priceEstimate: "Mulai Rp35rb / m²",
    iconName: "paintbrush",
  },
  {
    id: "plafon-gypsum",
    name: "Plafon & Gypsum",
    shortDesc: "Pemasangan plafon PVC, gypsum, rangka hollow, dan list profil.",
    priceEstimate: "Mulai Rp135rb / m²",
    iconName: "layers",
  },
  {
    id: "atap-kanopi",
    name: "Atap & Kanopi",
    shortDesc: "Perbaikan atap bocor, ganti seng/spandek, dan pasang kanopi carport.",
    priceEstimate: "Mulai Rp350rb / m²",
    iconName: "umbrella",
  },
  {
    id: "keramik-granit",
    name: "Keramik & Granit",
    shortDesc: "Pemasangan keramik lantai, granit 60x60, keramik dinding & kamar mandi.",
    priceEstimate: "Mulai Rp120rb / m²",
    iconName: "grid",
  },
  {
    id: "aluminium-las",
    name: "Aluminium & Las",
    shortDesc: "Pembuatan pagar minimalis, teralis, pintu lipat, dan kusen aluminium.",
    priceEstimate: "Mulai Rp450rb / m²",
    iconName: "wrench",
  },
];

export interface Partner {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  location: string;
  verified: boolean;
  experience: string;
  completedProjects: number;
  services: string[];
  initials: string;
  accentBg: string;
}

export const FEATURED_PARTNERS: Partner[] = [
  {
    id: "borneo-karya",
    name: "Borneo Karya",
    specialty: "Kontraktor & Tukang Bangunan",
    rating: 4.9,
    reviews: 124,
    location: "Pontianak Selatan",
    verified: true,
    experience: "9 Tahun",
    completedProjects: 148,
    services: ["Bangun Rumah", "Renovasi Rumah", "Tukang Bangunan"],
    initials: "BK",
    accentBg: "bg-[#073F32]",
  },
  {
    id: "rizky-renovasi",
    name: "Rizky Renovasi",
    specialty: "Renovasi & Perbaikan Rumah",
    rating: 4.8,
    reviews: 97,
    location: "Pontianak Kota",
    verified: true,
    experience: "7 Tahun",
    completedProjects: 112,
    services: ["Renovasi Rumah", "Keramik & Granit", "Cat & Finishing"],
    initials: "RR",
    accentBg: "bg-[#115E4B]",
  },
  {
    id: "mitra-bangun-kalbar",
    name: "Mitra Bangun Kalbar",
    specialty: "Bangun Rumah & Renovasi",
    rating: 4.9,
    reviews: 153,
    location: "Sungai Raya / Kubu Raya",
    verified: true,
    experience: "11 Tahun",
    completedProjects: 205,
    services: ["Bangun Rumah", "Atap & Kanopi", "Plafon & Gypsum"],
    initials: "MB",
    accentBg: "bg-[#0B4D3D]",
  },
  {
    id: "khatulistiwa-teknik",
    name: "Khatulistiwa Teknik",
    specialty: "Listrik, Plumbing & Pompa Air",
    rating: 4.9,
    reviews: 82,
    location: "Pontianak Tenggara",
    verified: true,
    experience: "6 Tahun",
    completedProjects: 190,
    services: ["Tukang Listrik", "Tukang Plumbing"],
    initials: "KT",
    accentBg: "bg-[#166534]",
  },
  {
    id: "jaya-las-pontianak",
    name: "Jaya Las & Kanopi",
    specialty: "Kanopi, Pagar & Aluminium",
    rating: 4.8,
    reviews: 64,
    location: "Pontianak Timur",
    verified: true,
    experience: "8 Tahun",
    completedProjects: 94,
    services: ["Atap & Kanopi", "Aluminium & Las"],
    initials: "JL",
    accentBg: "bg-[#073F32]",
  },
  {
    id: "warna-indah-finishing",
    name: "Warna Indah Finishing",
    specialty: "Cat, Plafon PVC & Gypsum",
    rating: 4.7,
    reviews: 51,
    location: "Pontianak Barat",
    verified: true,
    experience: "5 Tahun",
    completedProjects: 76,
    services: ["Cat & Finishing", "Plafon & Gypsum"],
    initials: "WI",
    accentBg: "bg-[#115E4B]",
  },
];

export const PONTIANAK_AREAS = [
  "Pontianak Kota",
  "Pontianak Selatan",
  "Pontianak Tenggara",
  "Pontianak Timur",
  "Pontianak Barat",
  "Pontianak Utara",
  "Sungai Raya (Kubu Raya)",
];

export const INSPIRATIONS = [
  {
    title: "Renovasi Dapur Minimalis & Meja Granit",
    location: "Jl. Ahmad Yani, Pontianak Selatan",
    duration: "10 Hari Kerja",
    budget: "± Rp18 Juta",
    category: "Renovasi Rumah",
  },
  {
    title: "Perbaikan Atap Bocor & Plafon PVC Anti Rayap",
    location: "Komplek Purnama, Pontianak",
    duration: "4 Hari Kerja",
    budget: "± Rp6,5 Juta",
    category: "Atap & Kanopi",
  },
  {
    title: "Pemasangan Kanopi Carport Hollow Galvanis",
    location: "Sungai Raya Dalam, Kubu Raya",
    duration: "3 Hari Kerja",
    budget: "± Rp8,2 Juta",
    category: "Aluminium & Las",
  },
];
