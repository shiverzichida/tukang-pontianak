import type { MaterialPrices } from "@/lib/simulatorData";

export interface MaterialSeoItem {
  slug: string;
  priceKey: keyof MaterialPrices;
  secondaryPriceKey?: keyof MaterialPrices;
  secondaryLabel?: string;
  secondaryUnit?: string;
  name: string;
  unit: string;
  metaTitle: string;
  metaDesc: string;
  heroTitle: string;
  heroDesc: string;
  specs: string[];
  deliveryNote: string;
  faqs: { q: string; a: string }[];
}

export const SEO_MATERIALS: MaterialSeoItem[] = [
  {
    slug: "jual-kayu-cerucuk-pontianak",
    priceKey: "cerucuk",
    name: "Kayu Cerucuk (Galam / Belian)",
    unit: "batang",
    metaTitle:
      "Jual Kayu Cerucuk Pontianak & Harga Terbaru (Galam / Belian) | TukangPontianak",
    metaDesc:
      "Cek harga dan pesan kayu cerucuk galam/belian di Pontianak & Kubu Raya. Cocok untuk pondasi tanah gambut rumah dan ruko, siap antar ke lokasi.",
    heroTitle: "Jual Kayu Cerucuk & Harga Terbaru di Pontianak",
    heroDesc:
      "Kayu cerucuk berkualitas untuk penguatan pondasi tanah gambut dan rawa di wilayah Pontianak, Sungai Raya, dan Kubu Raya.",
    specs: [
      "Panjang standar 4 meter (tersedia juga ukuran khusus 5m–6m)",
      "Diameter padat dan lurus, kuat menahan beban tapak cakar ayam",
      "Cocok untuk pondasi rumah 1 lantai, 2 lantai, maupun ruko di tanah gambut",
      "Bisa sekalian jasa pemancangan oleh tim tukang berpengalaman",
    ],
    deliveryNote:
      "Pengiriman melayani seluruh Kota Pontianak, Sungai Raya, dan Kubu Raya. Pembelian partai kecil maupun proyek borongan dilayani.",
    faqs: [
      {
        q: "Berapa batang cerucuk yang dibutuhkan untuk rumah tipe 36 atau 50 di Pontianak?",
        a: "Rata-rata rumah di atas tanah gambut Pontianak membutuhkan sekitar 60 hingga 120 batang cerucuk tergantung jumlah titik pondasi (biasanya 4–9 batang per titik cakar ayam). Anda bisa hitung otomatis di Simulator 3D kami.",
      },
      {
        q: "Apakah bisa pesan cerucuk sekaligus tukang pemancangnya?",
        a: "Bisa. Tim TukangPontianak melayani pengadaan material sekaligus jasa pemancangan cerucuk dan pengecoran pondasi cakar ayam.",
      },
    ],
  },
  {
    slug: "beli-pasir-pontianak",
    priceKey: "pasir",
    name: "Pasir Cor & Pasir Pasang",
    unit: "m³",
    metaTitle:
      "Beli Pasir Pontianak & Harga Pasir Cor / Pasang Terbaru | TukangPontianak",
    metaDesc:
      "Cek harga pasir cor dan pasir pasang terbaru di Pontianak & Kubu Raya. Pasir bersih minim lumpur untuk cor beton, plesteran, dan acian. Siap antar ke lokasi.",
    heroTitle: "Beli Pasir Cor & Pasir Pasang di Pontianak",
    heroDesc:
      "Pasir berkualitas bersih untuk adukan cor beton K-225, pasangan batako/bata ringan, serta plesteran dinding yang kuat dan tidak mudah retak.",
    specs: [
      "Pasir cor berbutir tajam & bersih untuk kekuatan beton maksimal",
      "Pasir pasang halus untuk pekerjaan plester & acian rapi",
      "Takaran kubikasi jelas per m³ / per pick-up / per dump truck",
      "Siap antar langsung ke lokasi proyek di Pontianak & Kubu Raya",
    ],
    deliveryNote:
      "Tersedia pengiriman skala renovasi harian (pick-up) hingga proyek bangun rumah/ruko (dump truck).",
    faqs: [
      {
        q: "Apa bedanya pasir cor dan pasir pasang?",
        a: "Pasir cor memiliki butiran lebih kasar dan tajam sehingga mengikat kuat dengan semen & batu split untuk sloof/kolom. Pasir pasang lebih halus untuk plesteran dan pemasangan dinding.",
      },
    ],
  },
  {
    slug: "beli-batu-split-koral-pontianak",
    priceKey: "batuSplit",
    name: "Batu Split / Koral Cor",
    unit: "m³",
    metaTitle:
      "Beli Batu Split & Koral Cor Pontianak (Harga Terbaru) | TukangPontianak",
    metaDesc:
      "Informasi harga dan pemesanan batu split / koral cor 1–2 & 2–3 di Pontianak dan Kalbar. Material wajib untuk cor tapak cakar ayam, sloof, kolom & dak beton.",
    heroTitle: "Beli Batu Split / Koral Cor di Pontianak",
    heroDesc:
      "Batu pecah (split) ukuran 1–2 dan 2–3 berkualitas keras untuk pengecoran tapak cakar ayam, sloof, kolom, ring balk, dan dak beton.",
    specs: [
      "Batu split pecah mesin ukuran seragam 1–2 cm dan 2–3 cm",
      "Bersih dan keras, menghasilkan mutu beton kokoh untuk ruko & rumah bertingkat",
      "Bisa dipesan sepaket dengan pasir cor dan semen",
    ],
    deliveryNote:
      "Pengiriman cepat ke lokasi proyek di Pontianak Kota, Selatan, Tenggara, Timur, Barat, Utara, dan Sungai Raya.",
    faqs: [
      {
        q: "Berapa perbandingan campuran cor beton pakai batu split?",
        a: "Untuk struktur rumah standar (seperti 1:2:3), dibutuhkan sekitar 0,8 m³ batu split, 0,55 m³ pasir, dan 7–7,5 sak semen untuk setiap 1 m³ beton.",
      },
    ],
  },
  {
    slug: "beli-semen-pontianak",
    priceKey: "semen",
    name: "Semen Portland (50 kg)",
    unit: "sak",
    metaTitle:
      "Beli Semen Pontianak & Harga Semen 50kg Terbaru | TukangPontianak",
    metaDesc:
      "Cek harga semen 50 kg terbaru di Pontianak untuk pekerjaan cor struktur, plesteran, dan pasangan dinding. Siap antar sepaket dengan pasir, batu & besi.",
    heroTitle: "Beli Semen 50 kg Harga Terjangkau di Pontianak",
    heroDesc:
      "Semen Portland kemasan 50 kg segar (bukan stok lama yang mengeras) untuk kebutuhan cor beton, pasangan dinding, hingga renovasi rumah.",
    specs: [
      "Kemasan 50 kg standar konstruksi struktur & finishing",
      "Stok selalu baru, kering, dan bebas gumpalan",
      "Bisa digabung pengiriman dengan pasir, batu split, batako & besi beton",
    ],
    deliveryNote:
      "Cocok untuk kebutuhan proyek renovasi maupun borongan bangun rumah/ruko di seluruh Pontianak & Kubu Raya.",
    faqs: [
      {
        q: "Apakah bisa beli semen sekaligus material struktur lainnya dalam satu order?",
        a: "Sangat bisa. Anda cukup hitung kebutuhan seluruh material di Simulator 3D kami, lalu kirim daftarnya via WhatsApp agar dihitung ongkir paling hemat.",
      },
    ],
  },
  {
    slug: "beli-besi-beton-pontianak",
    priceKey: "besiUtama",
    secondaryPriceKey: "besiBegel",
    secondaryLabel: "Besi Begel / Cincin (Ø6/8)",
    secondaryUnit: "batang",
    name: "Besi Beton Utama (Ø10/12)",
    unit: "batang",
    metaTitle:
      "Beli Besi Beton Pontianak (Ø6, Ø8, Ø10, Ø12) & Harga Terbaru | TukangPontianak",
    metaDesc:
      "Cek harga besi beton polos & ulir (Ø6, Ø8, Ø10, Ø12) panjang 12m di Pontianak. Material penting penulangan pondasi cakar ayam, sloof, kolom & dak ruko.",
    heroTitle: "Beli Besi Beton SNI (Utama & Begel) di Pontianak",
    heroDesc:
      "Besi beton panjang 12 meter standar SNI untuk kerangka tulangan tapak cakar ayam, sloof, kolom praktis, ring balk, hingga dak lantai rumah/ruko.",
    specs: [
      "Tersedia diameter Ø6, Ø8 (begel/cincin) hingga Ø10, Ø12, Ø13 (tulangan utama)",
      "Panjang standar 12 meter per batang, kokoh dan presisi",
      "Tersedia juga kawat bendrat pengikat dan jasa perakitan besi di lokasi",
    ],
    deliveryNote:
      "Melayani pengantaran besi beton ke seluruh wilayah Pontianak, Sungai Raya, dan Kubu Raya.",
    faqs: [
      {
        q: "Diameter besi apa yang cocok untuk rumah 1 lantai dan 2 lantai di Pontianak?",
        a: "Untuk rumah 1 lantai umumnya menggunakan besi Ø10 untuk tulangan utama dan Ø6/Ø8 untuk begel. Untuk rumah 2 lantai atau ruko disarankan Ø12/Ø13 ulir dengan begel Ø8.",
      },
    ],
  },
  {
    slug: "jual-tanah-timbun-pontianak",
    priceKey: "tanahTimbun",
    name: "Tanah Timbun / Pasir Urug",
    unit: "rit",
    metaTitle:
      "Jual Tanah Timbun & Pasir Urug Pontianak (Per Rit) | TukangPontianak",
    metaDesc:
      "Pesan tanah timbun dan pasir urug per rit di Pontianak & Kubu Raya. Solusi meninggikan kavling lahan gambut dan lantai rumah agar bebas genangan air pasang.",
    heroTitle: "Jual Tanah Timbun & Pasir Urug Per Rit di Pontianak",
    heroDesc:
      "Pengadaan tanah timbun dan pasir urug untuk pematangan kavling lahan rawa/gambut dan peninggian elevasi lantai rumah di Pontianak.",
    specs: [
      "Penjualan per rit dump truck langsung antar ke lokasi kavling/rumah",
      "Tersedia tanah timbun merah/laterit dan pasir urug padat",
      "Penting untuk mencegah halaman atau lantai rumah tergenang saat air pasang",
    ],
    deliveryNote:
      "Pastikan akses jalan menuju lokasi dapat dilalui truk (atau konsultasikan alternatif angkutan pick-up via WhatsApp).",
    faqs: [
      {
        q: "Lebih bagus tanah timbun atau pasir urug untuk bawah lantai rumah?",
        a: "Untuk dasar lahan luar ruangan bisa menggunakan tanah timbun, sedangkan untuk bagian bawah lantai keramik di dalam sloof sangat disarankan pasir urug agar lebih cepat padat dan tidak mudah turun.",
      },
    ],
  },
  {
    slug: "beli-batako-hebel-pontianak",
    priceKey: "batakoHebel",
    name: "Batako / Bata Ringan (Hebel)",
    unit: "buah",
    metaTitle:
      "Beli Batako & Bata Ringan (Hebel) Pontianak Harga Terbaru | TukangPontianak",
    metaDesc:
      "Cek harga batako press dan bata ringan (hebel) di Pontianak. Material dinding ringan yang sangat ideal untuk struktur bangunan di atas tanah gambut.",
    heroTitle: "Beli Batako & Bata Ringan (Hebel) di Pontianak",
    heroDesc:
      "Material dinding ringan dan presisi yang mengurangi beban pondasi di atas tanah gambut Pontianak serta mempercepat pekerjaan tukang.",
    specs: [
      "Batako press padat dan tidak mudah pecah saat pemasangan",
      "Tersedia opsi bata ringan (hebel) untuk hasil dinding lebih ringan & kedap panas",
      "Estimasi kebutuhan sekitar 13 buah batako per m² luas dinding",
    ],
    deliveryNote:
      "Pengiriman langsung ke lokasi proyek di seluruh Pontianak & Kubu Raya.",
    faqs: [
      {
        q: "Kenapa batako atau hebel lebih disarankan di tanah gambut Pontianak?",
        a: "Karena bobotnya jauh lebih ringan dibanding bata merah pejal sehingga tidak membebani pondasi cerucuk di atas tanah gambut.",
      },
    ],
  },
];
