import type { MaterialPrices } from "@/lib/simulatorData";

export interface MaterialSeoItem {
  slug: string;
  priceKey?: keyof MaterialPrices;
  productId?: string;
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
  imageUrl?: string;
  schemaPrice?: number;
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
    name: "Semen Conch PCC (50 kg)",
    unit: "sak",
    imageUrl: "/images/materials/semen.jpg",
    schemaPrice: 99500,
    metaTitle:
      "Jual Semen Pontianak & Harga Semen Conch 50kg (Rp 99.500/sak) | TukangPontianak",
    metaDesc:
      "Jual & beli semen Conch PCC 50 kg SNI di Pontianak & Kubu Raya harga Rp 99.500 per sak. Stok kering siap antar untuk cor beton, plesteran, bangun rumah & ruko.",
    heroTitle: "Jual Semen Conch 50 kg di Pontianak — Ready Stok & Siap Antar",
    heroDesc:
      "Cari tempat beli semen di Pontianak? Kami menyediakan Semen Portland Komposit (PCC) Conch SNI 15-7064-2004 kemasan 50 kg dengan harga Rp 99.500/sak. Stok selalu baru, kering, tidak mengeras, siap dikirim ke seluruh Pontianak, Sungai Raya, Sungai Kakap, dan Kubu Raya.",
    specs: [
      "Merek resmi Semen Conch PCC (Portland Composite Cement) standar SNI 15-7064-2004",
      "Berat bersih 50 kg/sak, kualitas internasional, kuat untuk cor struktur maupun plester aci",
      "Stok selalu baru, disimpan di tempat kering dan bebas gumpalan",
      "Melayani pembelian eceran, kebutuhan renovasi rumah, hingga suplai proyek/borongan",
      "Bisa digabung satu pengiriman dengan pasir cor, batu split, batako, kayu cerucuk & besi beton",
    ],
    deliveryNote:
      "Pengiriman cepat ke seluruh kecamatan Pontianak (Kota, Selatan, Tenggara, Timur, Barat, Utara), Sungai Raya, Sungai Kakap, Kubu Raya, dan sekitarnya. Hubungi WA 0896-1932-0345 untuk cek ongkir & jadwal kirim hari ini.",
    faqs: [
      {
        q: "Berapa harga semen 50 kg di Pontianak saat ini?",
        a: "Harga acuan Semen Conch PCC kemasan 50 kg di TukangPontianak adalah Rp 99.500 per sak (belum termasuk ongkos kirim sesuai jarak). Hubungi WhatsApp kami untuk konfirmasi stok dan penawaran jumlah besar.",
      },
      {
        q: "Apakah bisa beli semen eceran maupun partai besar untuk proyek?",
        a: "Bisa. Kami melayani pembelian satuan untuk renovasi ringan hingga kebutuhan puluhan atau ratusan sak untuk bangun rumah, ruko, dan proyek kontraktor di Pontianak & Kubu Raya.",
      },
      {
        q: "Wilayah mana saja yang dilayani pengiriman semen?",
        a: "Kami melayani pengantaran ke Pontianak Kota, Pontianak Selatan, Pontianak Tenggara, Pontianak Timur, Pontianak Barat, Pontianak Utara, Sungai Raya, Sungai Kakap, Rasau Jaya, hingga area Kubu Raya sekitarnya.",
      },
      {
        q: "Apakah bisa beli semen sekaligus pasir, batu split, dan besi dalam satu order?",
        a: "Sangat bisa. Anda cukup hitung kebutuhan seluruh material di Simulator 3D kami, lalu kirim daftarnya via WhatsApp agar diatur pengiriman sekalian dan ongkir lebih hemat.",
      },
      {
        q: "Apakah Semen Conch PCC cocok untuk cor pondasi, sloof, kolom, dan plesteran?",
        a: "Ya. Semen Conch PCC SNI 15-7064-2004 sangat cocok digunakan untuk adukan beton struktural rumah/ruko, pasangan bata/batako, plesteran dinding, hingga pekerjaan acian.",
      },
    ],
  },
  {
    slug: "harga-semen-conch-pontianak",
    priceKey: "semen",
    name: "Semen Conch PCC 50 kg SNI",
    unit: "sak",
    imageUrl: "/images/materials/semen.jpg",
    schemaPrice: 99500,
    metaTitle:
      "Harga Semen Conch Pontianak 50kg Terbaru & Jual Ready Stok | TukangPontianak",
    metaDesc:
      "Update harga Semen Conch PCC 50 kg SNI di Pontianak Rp 99.500/sak. Pesan semen Conch siap kirim ke Pontianak, Sungai Raya & Kubu Raya via WhatsApp.",
    heroTitle: "Harga Semen Conch 50 kg Pontianak Terbaru — Rp 99.500/sak",
    heroDesc:
      "Dapatkan Semen Conch Portland Komposit (PCC) SNI 15-7064-2004 kemasan 50 kg langsung dari pemasok lokal Pontianak. Praktis pesan lewat WhatsApp tanpa repot antre, cocok untuk tukang, pemilik rumah, dan kontraktor di Kalbar.",
    specs: [
      "Produk: Semen Portland Komposit (PCC) CONCH — NRP 104-015-150027",
      "Standar mutu: SNI 15-7064-2004 / LSPr-004-IDN",
      "Berat bersih: 50 kg per sak (plastik/kertas kraft tahan lembap)",
      "Daya rekat tinggi, adukan pulen, dan hasil permukaan halus untuk plester & aci",
      "Harga acuan Rp 99.500/sak (tersedia harga khusus pengambilan banyak/proyek)",
    ],
    deliveryNote:
      "Tersedia pengantaran langsung ke lokasi proyek di wilayah Kota Pontianak, Sungai Raya, Kubu Raya, dan sekitarnya. Konfirmasi jadwal antar melalui WhatsApp 0896-1932-0345.",
    faqs: [
      {
        q: "Apakah stok Semen Conch 50 kg di Pontianak tersedia hari ini?",
        a: "Ya, kami terus memperbarui ketersediaan stok Semen Conch PCC 50 kg. Silakan klik tombol WhatsApp untuk memastikan jumlah sak dan estimasi waktu tiba di lokasi Anda.",
      },
      {
        q: "Bagaimana cara menghitung kebutuhan sak semen untuk bangun atau cor rumah?",
        a: "Untuk beton campuran 1:2:3 dibutuhkan sekitar 7–7,5 sak semen per 1 m³ beton. Anda juga bisa memakai kalkulator Simulator 3D gratis di tukangpontianak.biz.id/simulator untuk hitung otomatis.",
      },
      {
        q: "Apakah bisa pesan Semen Conch sekalian jasa tukang cor/bangun rumah?",
        a: "Bisa. Selain menjual Semen Conch, tim TukangPontianak siap membantu pekerjaan cor, plesteran, bangun rumah, ruko, hingga pondasi cerucuk di Pontianak.",
      },
      {
        q: "Mengapa harga semen di Pontianak dapat berubah sewaktu-waktu?",
        a: "Harga semen di Kalbar mengikuti kelancaran pasokan distributor dan ongkos angkutan. Karena itu kami selalu mencantumkan harga acuan terbaru dan konfirmasi final sebelum pengiriman.",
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
  {
    slug: "kanopi-cordoba-pontianak",
    productId: "prod-kanopi-cordoba",
    name: "Kanopi Cordoba",
    unit: "m²",
    imageUrl: "/images/materials/kanopi-cordoba.jpg",
    schemaPrice: 425000,
    metaTitle:
      "Harga Kanopi Cordoba Pontianak (Rp 425.000/m²) & Jasa Pasang | TukangPontianak",
    metaDesc:
      "Jasa pembuatan & pasang Kanopi Cordoba di Pontianak & Kubu Raya harga Rp 425.000/m². Rangka besi hollow hitam kokoh, lis talang bertingkat rapi, survei ukur gratis.",
    heroTitle: "Kanopi Cordoba Pontianak — Rp 425.000/m² Rapi & Kokoh",
    heroDesc:
      "Cari kanopi carport modern yang rapi dan tahan cuaca Pontianak? Kanopi Cordoba menggunakan rangka besi hollow hitam berkualitas dengan lis talang bertingkat serta pipa pembuangan air yang tersambung rapi.",
    specs: [
      "Harga transparan Rp 425.000 per m² (melayani survei & ukur langsung di lokasi)",
      "Model Cordoba dengan lis talang depan bertingkat elegan & tampilan modern",
      "Rangka besi hollow hitam kokoh dengan finishing cat anti karat",
      "Dilengkapi pipa pembuangan air hujan rapi di sisi tiang",
      "Cocok untuk carport rumah minimalis, perumahan cluster, maupun teras ruko",
    ],
    deliveryNote:
      "Melayani survei, pengukuran, fabrikasi, dan pemasangan Kanopi Cordoba di seluruh Kota Pontianak, Sungai Raya, Sungai Kakap, dan Kubu Raya. Hubungi WA 0896-1932-0345.",
    faqs: [
      {
        q: "Berapa harga Kanopi Cordoba per meter persegi di Pontianak?",
        a: "Harga acuan Kanopi Cordoba di TukangPontianak adalah Rp 425.000 per m². Total biaya dihitung dari luas (panjang × lebar) setelah pengukuran di lokasi.",
      },
      {
        q: "Berapa lama pengerjaan dan pemasangan Kanopi Cordoba?",
        a: "Rata-rata proses fabrikasi dan pemasangan memakan waktu 3–7 hari kerja tergantung luas carport dan antrean jadwal bengkel las.",
      },
      {
        q: "Apakah bisa survei dan ukur lokasi dulu di area Pontianak & Kubu Raya?",
        a: "Bisa. Kirim alamat atau share lokasi Google Maps melalui WhatsApp 0896-1932-0345 agar tim kami menjadwalkan survei ukur lokasi.",
      },
      {
        q: "Apa beda Kanopi Cordoba dengan Kanopi Cremona?",
        a: "Kanopi Cordoba tampil lebih modern dengan lis talang depan bertingkat dan sistem pipa pembuangan air tertutup rapi (Rp 425.000/m²), sedangkan Kanopi Cremona menonjolkan rangka truss motif segitiga/zig-zag yang ekonomis dan kokoh (Rp 375.000/m²).",
      },
    ],
  },
  {
    slug: "kanopi-cremona-pontianak",
    productId: "prod-kanopi-cremona",
    name: "Kanopi Cremona",
    unit: "m²",
    imageUrl: "/images/materials/kanopi-cremona.jpg",
    schemaPrice: 375000,
    metaTitle:
      "Harga Kanopi Cremona Pontianak (Rp 375.000/m²) & Jasa Pasang | TukangPontianak",
    metaDesc:
      "Jasa buat & pasang Kanopi Cremona di Pontianak & Kubu Raya harga Rp 375.000/m². Rangka truss besi hollow motif zig-zag kuat, rapi, dan ekonomis untuk carport rumah.",
    heroTitle: "Kanopi Cremona Pontianak — Rp 375.000/m² Kuat & Ekonomis",
    heroDesc:
      "Kanopi Cremona pilihan tepat bagi pemilik rumah di Pontianak yang menginginkan rangka kokoh dengan desain truss segitiga/zig-zag yang tegas, awet, dan ramah anggaran.",
    specs: [
      "Harga acuan Rp 375.000 per m² (dihitung berdasarkan luas panjang × lebar)",
      "Konstruksi rangka truss model Cremona yang kuat menahan beban & angin",
      "Finishing las rapi dan cat hitam anti karat tahan cuaca hujan Pontianak",
      "Ideal untuk carport rumah subsidi, rumah minimalis, teras samping, dan garasi",
      "Dikerjakan oleh tim bengkel las lokal berpengalaman di Pontianak",
    ],
    deliveryNote:
      "Siap survei dan pemasangan Kanopi Cremona di Pontianak Kota, Selatan, Tenggara, Timur, Barat, Utara, Sungai Raya, dan Kubu Raya. Konsultasi via WA 0896-1932-0345.",
    faqs: [
      {
        q: "Berapa harga Kanopi Cremona di Pontianak?",
        a: "Harga acuan Kanopi Cremona di TukangPontianak adalah Rp 375.000 per m². Hubungi WhatsApp kami dengan perkiraan ukuran carport untuk estimasi biaya cepat.",
      },
      {
        q: "Apakah Kanopi Cremona tahan karat untuk cuaca lembap Pontianak?",
        a: "Ya. Rangka besi hollow dicat dengan lapisan anti karat dan sambungan las dirapikan agar awet menghadapi panas dan hujan deras khas Pontianak.",
      },
      {
        q: "Berapa contoh biaya untuk carport ukuran 4m × 5m?",
        a: "Dengan luas 20 m², estimasi Kanopi Cremona adalah sekitar Rp 7.500.000 (20 × Rp 375.000). Nilai final dipastikan setelah survei ukur lapangan.",
      },
      {
        q: "Apakah bisa pesan sepaket dengan pagar minimalis?",
        a: "Bisa. Banyak klien kami memesan paket Kanopi Cremona sekaligus Pagar Minimalis Modern agar tampilan fasad rumah serasi.",
      },
    ],
  },
  {
    slug: "pagar-minimalis-pontianak",
    productId: "prod-pagar-minimalis-modern",
    name: "Pagar Minimalis Modern",
    unit: "m",
    imageUrl: "/images/materials/pagar-minimalis-modern.jpg",
    schemaPrice: 725000,
    metaTitle:
      "Harga Pagar Minimalis Modern Pontianak (Rp 725.000/m) | TukangPontianak",
    metaDesc:
      "Jasa pembuatan pagar besi minimalis modern di Pontianak & Kubu Raya harga Rp 725.000/m. Model geser/sliding kombinasi expanded metal & plat doff hitam elegan.",
    heroTitle: "Pagar Minimalis Modern Pontianak — Rp 725.000/m Rapi & Elegan",
    heroDesc:
      "Tingkatkan keamanan dan tampilan depan rumah Anda dengan Pagar Minimalis Modern kombinasi expanded metal (wiremesh wajik) dan panel plat hitam doff. Tersedia model pintu geser/sliding lengkap dengan rel dan pintu akses.",
    specs: [
      "Harga acuan Rp 725.000 per meter (m) sesuai ukuran panjang pagar",
      "Desain modern hitam doff kombinasi expanded metal atas & panel solid bawah",
      "Tersedia opsi pintu dorong/sliding + pintu akses samping + roda & rel",
      "Las penuh rapi, halus, dan dilapisi cat anti karat berkualitas",
      "Cocok untuk rumah minimalis modern, cluster, maupun ruko di Pontianak & Kubu Raya",
    ],
    deliveryNote:
      "Melayani pengukuran, pembuatan di bengkel las, dan pemasangan pagar di seluruh Kota Pontianak, Sungai Raya, dan Kubu Raya. Hubungi WA 0896-1932-0345.",
    faqs: [
      {
        q: "Berapa harga Pagar Minimalis Modern di Pontianak?",
        a: "Harga acuan Pagar Minimalis Modern adalah Rp 725.000 per meter. Kirim perkiraan panjang dan tinggi pagar via WhatsApp untuk estimasi cepat.",
      },
      {
        q: "Apakah bisa custom ukuran pintu akses dan arah geser pagar?",
        a: "Bisa. Arah sliding (kiri/kanan), lebar pintu akses orang, hingga motif panel bisa disesuaikan dengan kondisi lahan depan rumah Anda.",
      },
      {
        q: "Berapa lama waktu pengerjaan pagar minimalis?",
        a: "Rata-rata 4–7 hari kerja sejak pengukuran lokasi dan kesepakatan desain serta DP.",
      },
      {
        q: "Apakah melayani juga pembuatan kanopi agar serasi dengan pagar?",
        a: "Ya, kami juga menyediakan Kanopi Cordoba (Rp 425.000/m²) dan Kanopi Cremona (Rp 375.000/m²) dengan warna hitam doff senada.",
      },
    ],
  },
];
