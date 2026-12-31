export interface PortfolioPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  size: string;
  budget: string;
  year: string;
  status: string;
  summary: string;
  highlights: string[];
  model3dUrl?: string;
  denahUrl?: string;
  coverImage: string;
  photos: PortfolioPhoto[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "ra-beauty-at-home",
    title: "RA Beauty Bar & Kantor At Home Carwash",
    subtitle: "Desain Interior Salon Nail Art, Eyelash & Kantor Admin dalam 1 Bangunan",
    category: "Desain & Interior Komersial",
    location: "Pontianak",
    size: "4,80 × 7,60 m (±36,5 m²)",
    budget: "Estimasi Rp 70–80 Juta",
    year: "2026",
    status: "Konsep & Model 3D Siap Bangun",
    summary:
      "Penggabungan salon kecantikan (Ra Beauty Bar) di area depan dan kantor admin cuci mobil panggilan (At Home Carwash) di bagian belakang dengan akses lorong terpisah, sehingga privasi klien salon tetap terjaga. Material disesuaikan agar mudah dikerjakan tukang interior lokal Pontianak.",
    highlights: [
      "Pintu kaca sliding aluminium putih di depan (hemat ruang ayun)",
      "Partisi gypsum 2 sisi + rockwool peredam suara (salon ↔ kantor)",
      "Panel WPC kayu tahan lembap/rayap + aksen arch soft pink (salon)",
      "Backdrop HPL hitam glossy + list gold & LED teal (kantor)",
      "Meja nail art 2 seat sejajar rak kutek ber-LED strip & 2 bed eyelash",
      "Lampu sorot rel (track light) & LED strip 12V warm white",
      "Mempertahankan lantai porselen putih 60×60 eksisting (hemat biaya)",
    ],
    model3dUrl: "https://ra-beauty-3d.43-173-33-53.sslip.io/",
    denahUrl: "https://ra-beauty-3d.43-173-33-53.sslip.io/denah.html",
    coverImage: "/images/portofolio/ra-beauty-at-home/ra-beauty-depan.jpg",
    photos: [
      {
        src: "/images/portofolio/ra-beauty-at-home/ra-beauty-depan.jpg",
        alt: "Desain Interior Ra Beauty Bar dari Pintu Kaca Depan",
        caption: "Tampak depan Ra Beauty Bar — 2 bed eyelash, meja nail art, rak kutek & backdrop arch pink.",
      },
      {
        src: "/images/portofolio/ra-beauty-at-home/ra-beauty-nail-kasir.jpg",
        alt: "Sudut Nail Art dan Meja Kasir Ra Beauty Bar",
        caption: "Sudut nail art sejajar rak kutek LED + meja kasir mini dengan jarak berdiri 55 cm.",
      },
      {
        src: "/images/portofolio/ra-beauty-at-home/at-home-kantor.jpg",
        alt: "Desain Interior Kantor At Home Carwash",
        caption: "Kantor admin At Home Carwash — backdrop WPC, akrilik hitam logo asli, LED teal & credenza.",
      },
    ],
  },
];
