export const SITE_URL = "https://tukangpontianak.biz.id";

export const BUSINESS_INFO = {
  name: "TukangPontianak (Tukang Bangunan Pontianak)",
  streetAddress: "Gg. Sarikaton No.1, Sungai Bangkong",
  addressLocality: "Kec. Pontianak Kota, Kota Pontianak",
  addressRegion: "Kalimantan Barat",
  postalCode: "78116",
  addressCountry: "ID",
  fullAddress:
    "Gg. Sarikaton No.1, Sungai Bangkong, Kec. Pontianak Kota, Kota Pontianak, Kalimantan Barat 78116",
  phoneDisplay: "0896-1932-0345",
  phoneIntl: "+62-896-1932-0345",
  mapsUrl: "https://maps.app.goo.gl/NPe2pd6PWtkzQYaRA",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Tukang+Bangunan+Pontianak,+Gg.+Sarikaton+No.1,+Sungai+Bangkong,+Pontianak+Kota,+Kalimantan+Barat+78116&output=embed",
};

export interface SeoFaq {
  q: string;
  a: string;
}

export interface SeoServicePage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  heroTitle: string;
  heroSubtitle: string;
  priceRange: string;
  scopeList: string[];
  whyUs: string[];
  faqs: SeoFaq[];
}

export const SEO_SERVICES: SeoServicePage[] = [
  {
    slug: "jasa-bangun-rumah-pontianak",
    title: "Jasa Bangun Rumah Pontianak & Kalbar",
    metaTitle:
      "Jasa Bangun Rumah Pontianak & Kalbar Terpercaya (RAB Transparan) | TukangPontianak",
    metaDesc:
      "Jasa bangun rumah di Pontianak, Kubu Raya, dan Kalbar mulai dari pondasi cerucuk gambut hingga terima kunci. Tukang lokal berpengalaman, survei gratis & RAB transparan.",
    heroTitle: "Jasa Bangun Rumah Profesional di Pontianak & Kalbar",
    heroSubtitle:
      "Bangun rumah 1 atau 2 lantai di atas tanah gambut maupun tanah keras dengan struktur kokoh, cerucuk terukur, RAB jelas, dan garansi pengerjaan.",
    priceRange: "Mulai Rp3.000.000 – Rp4.500.000 / m² (Terima Bersih)",
    scopeList: [
      "Survei lahan & pengukuran titik pondasi cerucuk gambut",
      "Pekerjaan pondasi cakar ayam, balok sloof, dan timbunan lantai",
      "Rangka struktur beton bertulang, kolom, dan ring balk",
      "Pasangan dinding batako/hebel, plester, aci, dan pengecatan",
      "Rangka atap baja ringan, plafon PVC/gypsum, lantai keramik/granit, listrik & plumbing",
    ],
    whyUs: [
      "Berpengalaman menangani karakter tanah gambut khas Pontianak & Kubu Raya",
      "Bisa pilih mitra tukang sendiri atau dibantu tim TukangPontianak",
      "Tersedia Simulator 3D Denah & RAB untuk cek perkiraan biaya sebelum survei",
    ],
    faqs: [
      {
        q: "Berapa biaya bangun rumah per meter di Pontianak?",
        a: "Untuk borongan terima bersih (termasuk material dan tukang), kisaran biaya di Pontianak mulai Rp3.000.000 hingga Rp4.500.000 per m² tergantung spesifikasi material dan kedalaman cerucuk tanah gambut.",
      },
      {
        q: "Apakah bisa konsultasi dan survei lokasi gratis?",
        a: "Ya, survei lokasi dan konsultasi awal di wilayah Kota Pontianak dan Sungai Raya (Kubu Raya) gratis tanpa biaya.",
      },
    ],
  },
  {
    slug: "jasa-bangun-ruko-pontianak",
    title: "Jasa Bangun Ruko Pontianak (2 & 3 Lantai)",
    metaTitle:
      "Jasa Bangun Ruko Pontianak 2 & 3 Lantai Bergaransi | TukangPontianak",
    metaDesc:
      "Kontraktor dan jasa bangun ruko di Pontianak, Kubu Raya, dan Kalimantan Barat. Spesialis pondasi cerucuk berat, struktur beton bertulang 2–3 lantai, dan RAB transparan.",
    heroTitle: "Jasa Bangun Ruko 2 & 3 Lantai di Pontianak & Kalbar",
    heroSubtitle:
      "Pembangunan ruko komersial dan tempat usaha dengan perhitungan struktur kuat, besi beton berstandar SNI, dan jadwal kerja terukur.",
    priceRange: "Mulai Rp3.500.000 – Rp5.200.000 / m² (Borongan Ruko)",
    scopeList: [
      "Pancang cerucuk rapat / bore pile sesuai beban ruko 2–3 lantai",
      "Pondasi tapak cakar ayam berat & sloof gantung kokoh",
      "Cor pelat lantai dak beton bertulang, tangga, dan kolom struktur",
      "Pemasangan rolling door, pintu kaca aluminium, keramik & sanitasi",
      "Instalasi listrik 3-phase / 1-phase serta jaringan air bersih & pembuangan",
    ],
    whyUs: [
      "Tim khusus struktur ruko bertingkat di area komersial Pontianak",
      "Pembayaran bertahap per termin sesuai progres lapangan",
      "RAB tertulis rinci mencegah pembengkakan biaya di tengah proyek",
    ],
    faqs: [
      {
        q: "Apakah melayani bangun ruko dari nol maupun renovasi ruko lama?",
        a: "Ya, kami melayani pembangunan ruko baru 2–3 lantai maupun renovasi ruko lama menjadi kantor, toko, kafe, atau gudang di Pontianak dan Kalbar.",
      },
      {
        q: "Bagaimana sistem pembayarannya?",
        a: "Pembayaran dilakukan bertahap dalam 4 termin sesuai progres pekerjaan di lapangan sehingga aman bagi pemilik proyek.",
      },
    ],
  },
  {
    slug: "jasa-renovasi-rumah-pontianak",
    title: "Jasa Renovasi Rumah Pontianak",
    metaTitle:
      "Jasa Renovasi Rumah Pontianak (Dapur, Kamar Mandi, Tingkat) | TukangPontianak",
    metaDesc:
      "Jasa renovasi rumah terpercaya di Pontianak & Kubu Raya. Melayani renovasi dapur, kamar mandi, tambah kamar, perbaikan atap, hingga renovasi total.",
    heroTitle: "Jasa Renovasi & Perombakan Rumah di Pontianak",
    heroSubtitle:
      "Dari renovasi dapur, kamar mandi, tambah ruangan, hingga naik lantai — dikerjakan tukang lokal berpengalaman dengan hasil rapi dan tepat waktu.",
    priceRange: "Sistem Harian (Rp150.000–Rp250.000/hari) atau Borongan RAB",
    scopeList: [
      "Renovasi dapur, pembuatan meja beton cor & pemasangan granit",
      "Renovasi kamar mandi, ganti kloset, waterproofing & keramik dinding",
      "Penambahan kamar tidur, sekat ruangan, atau perluasan teras",
      "Peninggian lantai rumah yang sering tergenang air pasang",
      "Perbaikan retak dinding, lantai amblas, dan peremajaan tampak depan",
    ],
    whyUs: [
      "Fleksibel untuk renovasi kecil maupun renovasi total",
      "Pekerjaan rapi, bersih, dan bergaransi 30 hari",
      "Bisa cek estimasi awal langsung lewat kalkulator di website",
    ],
    faqs: [
      {
        q: "Renovasi kecil seperti kamar mandi atau dapur apakah dilayani?",
        a: "Tentu, kami melayani renovasi skala kecil, sedang, hingga total di seluruh kecamatan Kota Pontianak dan Sungai Raya.",
      },
      {
        q: "Bisa pakai sistem borongan tenaga saja?",
        a: "Bisa. Anda bisa memilih borongan tenaga saja (material Anda beli sendiri) atau terima bersih termasuk material.",
      },
    ],
  },
  {
    slug: "tukang-bangunan-pontianak",
    title: "Tukang Bangunan Harian & Borongan Pontianak",
    metaTitle:
      "Tukang Bangunan Pontianak Harian & Borongan Profesional | TukangPontianak",
    metaDesc:
      "Cari tukang bangunan harian atau borongan di Pontianak? Tukang batu, plester, aci, pasang keramik, hingga perbaikan rumah cepat & terpercaya.",
    heroTitle: "Tukang Bangunan Harian & Borongan di Pontianak",
    heroSubtitle:
      "Butuh tukang batu, tukang kayu, atau tim perbaikan cepat? Mitra lokal kami siap datang ke lokasi Anda di seluruh Pontianak & Kubu Raya.",
    priceRange: "Rp150.000 – Rp250.000 / hari atau Borongan Pekerjaan",
    scopeList: [
      "Pasang batako/bata, plesteran, dan acian dinding halus",
      "Perbaikan lantai keramik pecah atau terangkat (popping)",
      "Perbaikan pagar, tembok retak, dan saluran pembuangan",
      "Pembuatan bak air, septic tank, dan sumur resapan",
      "Pekerjaan perbaikan rumah harian tanpa ribet",
    ],
    whyUs: [
      "Mitra lokal Pontianak beridentitas jelas dan terverifikasi",
      "Respon cepat via WhatsApp (0896-1932-0345)",
      "Bisa pilih mitra langsung atau minta dicarikan tim kami",
    ],
    faqs: [
      {
        q: "Berapa tarif tukang bangunan harian di Pontianak?",
        a: "Tarif tukang harian berkisar Rp150.000 – Rp250.000 per hari tergantung keahlian (tukang kepala atau asisten) dan jenis pekerjaan.",
      },
    ],
  },
  {
    slug: "pondasi-cerucuk-tanah-gambut",
    title: "Jasa Pondasi Cerucuk & Cakar Ayam Tanah Gambut Pontianak",
    metaTitle:
      "Jasa Pondasi Cerucuk & Cakar Ayam Tanah Gambut Pontianak | TukangPontianak",
    metaDesc:
      "Ahli pondasi tanah gambut & rawa di Pontianak dan Kalbar. Pemancangan kayu cerucuk galam/belian, tapak cakar ayam, dan sloof beton anti amblas.",
    heroTitle: "Ahli Pondasi Cerucuk & Cakar Ayam Tanah Gambut Pontianak",
    heroSubtitle:
      "Membangun di lahan gambut Pontianak butuh perhitungan cerucuk dan beton yang tepat agar rumah tidak miring atau retak di kemudian hari.",
    priceRange: "Simulasi & Hitung Otomatis di Simulator 3D Kami",
    scopeList: [
      "Pemancangan kayu cerucuk galam / belian sesuai kedalaman tanah keras",
      "Galian & pembuatan lantai kerja plastik cor agar beton tidak terserap air gambut",
      "Pembesian & pengecoran tapak cakar ayam (footplate)",
      "Pemasangan balok sloof pengikat monolit antar kolom",
      "Pengurukan tanah timbun / pasir urug peninggian elevasi lantai",
    ],
    whyUs: [
      "Dilengkapi Simulator 3D Pondasi Gambut untuk lihat langsung jumlah cerucuk & biaya",
      "Tukang berpengalaman di lahan gambut Pontianak Utara, Tenggara, & Kubu Raya",
      "Struktur diikat kuat dengan sloof beton bertulang",
    ],
    faqs: [
      {
        q: "Kenapa rumah di Pontianak wajib pakai cerucuk?",
        a: "Sebagian besar tanah di Pontianak adalah tanah gambut/rawa lunak. Kayu cerucuk berfungsi menyalurkan beban bangunan hingga ke lapisan tanah keras agar rumah tidak amblas atau retak.",
      },
    ],
  },
  {
    slug: "tukang-listrik-plumbing-pontianak",
    title: "Jasa Tukang Listrik & Plumbing (Pipa Air) Pontianak",
    metaTitle:
      "Tukang Listrik & Pipa Air (Plumbing) Pontianak Panggilan | TukangPontianak",
    metaDesc:
      "Jasa tukang listrik & tukang ledeng/plumbing panggilan di Pontianak. Instalasi lampu, MCB, korsleting, pipa bocor, saluran mampet & pasang pompa air.",
    heroTitle: "Tukang Listrik & Pipa Air (Plumbing) Panggilan Pontianak",
    heroSubtitle:
      "Penanganan cepat masalah listrik, instalasi baru, pipa bocor, saluran mampet, serta pemasangan pompa & tandon air rumah atau ruko.",
    priceRange: "Mulai Rp150.000 / kunjungan atau per titik instalasi",
    scopeList: [
      "Perbaikan korsleting listrik, tambah daya / ganti panel MCB & grounding",
      "Penambahan titik lampu, stop kontak, saklar, dan instalasi AC",
      "Perbaikan pipa air bersih bocor & saluran kamar mandi mampet",
      "Pemasangan pompa air, pompa pendorong (booster), dan menara tandon",
      "Instalasi water heater dan kran/sanitasi kamar mandi",
    ],
    whyUs: [
      "Penanganan cepat untuk kebutuhan mendesak di rumah maupun ruko",
      "Pengerjaan aman sesuai standar instalasi listrik & air",
      "Estimasi biaya dijelaskan di awal sebelum dikerjakan",
    ],
    faqs: [
      {
        q: "Apakah bisa panggil tukang listrik atau pipa hari ini juga?",
        a: "Bisa, silakan hubungi WhatsApp kami di 0896-1932-0345 dengan foto keluhan agar mitra terdekat di Pontianak bisa segera meluncur.",
      },
    ],
  },
  {
    slug: "jasa-kanopi-pagar-las-pontianak",
    title: "Jasa Kanopi, Pagar Minimalis & Bengkel Las Pontianak",
    metaTitle:
      "Jasa Pasang Kanopi, Pagar Besi & Aluminium Las Pontianak | TukangPontianak",
    metaDesc:
      "Jasa pembuatan kanopi carport, pagar besi minimalis, teralis jendela, pintu lipat, dan kusen aluminium di Pontianak & Kubu Raya.",
    heroTitle: "Jasa Kanopi Carport, Pagar Besi & Kusen Aluminium Pontianak",
    heroSubtitle:
      "Pembuatan kanopi baja ringan/besi hollow, pagar minimalis, teralis pengaman, dan kusen pintu-jendela aluminium rapi & tahan karat.",
    priceRange: "Mulai Rp350.000 – Rp650.000 / m²",
    scopeList: [
      "Kanopi carport besi hollow galvanis atap spandek pasir / alderon",
      "Pagar rumah minimalis, pintu dorong, dan pintu lipat ruko",
      "Teralis jendela anti maling & railing tangga / balkon",
      "Kusen, pintu, dan jendela aluminium anti rayap",
    ],
    whyUs: [
      "Material galvanis tahan karat untuk iklim lembap Pontianak",
      "Gratis ukur ke lokasi & konsultasi model",
      "Finishing las rapi dan cat anti karat",
    ],
    faqs: [
      {
        q: "Berapa lama pembuatan kanopi atau pagar rumah?",
        a: "Rata-rata pengerjaan kanopi atau pagar rumah standar memakan waktu 3–7 hari kerja sejak pengukuran.",
      },
    ],
  },
  {
    slug: "jasa-plafon-gypsum-pvc-cat-pontianak",
    title: "Jasa Plafon PVC, Gypsum & Pengecatan Rumah Pontianak",
    metaTitle:
      "Jasa Pasang Plafon PVC, Gypsum & Cat Rumah Pontianak | TukangPontianak",
    metaDesc:
      "Jasa pasang plafon PVC anti rayap, plafon gypsum, partisi ruangan, serta pengecatan interior dan eksterior rumah di Pontianak.",
    heroTitle: "Jasa Plafon PVC, Gypsum & Pengecatan Rumah di Pontianak",
    heroSubtitle:
      "Ubah suasana ruangan jadi lebih bersih, sejuk, dan modern dengan plafon PVC/gypsum serta pengecatan interior-eksterior tahan cuaca.",
    priceRange: "Plafon mulai Rp135.000 / m² • Cat mulai Rp35.000 / m²",
    scopeList: [
      "Pemasangan plafon PVC anti rayap dan anti lembap",
      "Plafon gypsum drop ceiling + rangka hollow & lampu downlight",
      "Perbaikan atap bocor sebelum penggantian plafon",
      "Pengecatan dinding interior, eksterior, dan pelapisan waterproof anti rembes",
    ],
    whyUs: [
      "Cocok untuk mengatasi plafon lapuk akibat atap bocor atau rayap",
      "Pengerjaan bersih dengan perlindungan lantai/perabot",
      "Banyak pilihan motif plafon PVC dan warna cat",
    ],
    faqs: [
      {
        q: "Lebih bagus plafon PVC atau gypsum untuk rumah di Pontianak?",
        a: "Plafon PVC sangat populer di Pontianak karena tahan lembap, anti rayap, dan tidak mudah rusak jika ada rembesan air, sementara gypsum unggul untuk model drop ceiling dan sambungan mulus.",
      },
    ],
  },
];

export interface SeoAreaPage {
  slug: string;
  name: string;
  regionLabel: string;
  metaTitle: string;
  metaDesc: string;
  soilNote: string;
  faqs: SeoFaq[];
}

export const SEO_AREAS: SeoAreaPage[] = [
  {
    slug: "pontianak-kota",
    name: "Pontianak Kota",
    regionLabel: "Kota Pontianak, Kalimantan Barat",
    metaTitle:
      "Jasa Tukang & Bangun Rumah di Pontianak Kota (Sungai Bangkong, Mariana, Tengah) | TukangPontianak",
    metaDesc:
      "Cari jasa tukang bangunan, renovasi rumah, ruko, listrik, dan plumbing di Kec. Pontianak Kota (Sungai Bangkong, Darat Sekip, Mariana). Basecamp dekat Anda!",
    soilNote:
      "Area Pontianak Kota (Sungai Bangkong, Mariana, Darat Sekip, Sungai Jawi) didominasi tanah aluvial-gambut padat. Kami siap melayani renovasi rumah tinggal, perbaikan ruko, hingga bangun baru dari lokasi workshop kami di Gg. Sarikaton No.1, Sungai Bangkong.",
    faqs: [
      {
        q: "Apakah tim TukangPontianak dekat dengan wilayah Pontianak Kota?",
        a: "Ya, titik Google Maps kami berada langsung di Gg. Sarikaton No.1, Sungai Bangkong, Kec. Pontianak Kota sehingga survei lokasi sangat cepat.",
      },
    ],
  },
  {
    slug: "pontianak-selatan",
    name: "Pontianak Selatan",
    regionLabel: "Kota Pontianak, Kalimantan Barat",
    metaTitle:
      "Jasa Tukang & Renovasi Rumah Pontianak Selatan (Kota Baru, Parit Tokaya, Akcaya) | TukangPontianak",
    metaDesc:
      "Jasa tukang bangunan, renovasi rumah, plafon, cat, dan bangun ruko terpercaya di Kec. Pontianak Selatan (Kota Baru, Purnama, Parit Tokaya, Akcaya, Benua Melayu).",
    soilNote:
      "Di kawasan Pontianak Selatan (sekitar Jl. Ahmad Yani, Purnama, Kota Baru, hingga Parit Tokaya), banyak perumahan dan area komersial yang membutuhkan struktur pondasi cerucuk yang rapi serta renovasi modern untuk dapur, kamar mandi, dan ruko.",
    faqs: [
      {
        q: "Apakah melayani komplek perumahan di sekitar Purnama & Kota Baru?",
        a: "Ya, mitra kami rutin mengerjakan renovasi dan perbaikan rumah di seluruh area Pontianak Selatan termasuk Purnama, Kota Baru, Parit Tokaya, dan Sepakat.",
      },
    ],
  },
  {
    slug: "pontianak-tenggara",
    name: "Pontianak Tenggara",
    regionLabel: "Kota Pontianak, Kalimantan Barat",
    metaTitle:
      "Jasa Tukang & Bangun Rumah Pontianak Tenggara (Bansir, Bangka Belitung) | TukangPontianak",
    metaDesc:
      "Layanan jasa tukang, bangun rumah tanah gambut, renovasi, dan kanopi di Kec. Pontianak Tenggara (Bansir Laut, Bansir Darat, Bangka Belitung).",
    soilNote:
      "Wilayah Pontianak Tenggara memiliki beberapa zona dengan lapisan gambut cukup tebal. Penggunaan cerucuk panjang dan tapak cakar ayam yang saling terikat sloof sangat dianjurkan untuk mencegah penurunan bangunan.",
    faqs: [
      {
        q: "Apakah bisa hitung kebutuhan cerucuk untuk tanah di Bansir / Bangka Belitung?",
        a: "Bisa! Anda dapat langsung mensimulasikan kondisi tanah gambut di halaman Simulator 3D kami, lalu tim kami akan survei kedalaman tanah di lokasi Anda.",
      },
    ],
  },
  {
    slug: "pontianak-timur",
    name: "Pontianak Timur",
    regionLabel: "Kota Pontianak, Kalimantan Barat",
    metaTitle:
      "Jasa Tukang & Bangun Rumah Pontianak Timur (Tanjung Hulu, Saigon, Banjar Serasan) | TukangPontianak",
    metaDesc:
      "Jasa tukang bangunan harian, borongan renovasi, atap bocor, kanopi las, dan bangun rumah di Kec. Pontianak Timur (Saigon, Tanjung Hulu, Tambelan Sampit).",
    soilNote:
      "Kawasan Pontianak Timur yang berdekatan dengan aliran Sungai Kapuas membutuhkan perhatian khusus pada peninggian elevasi lantai, pondasi cerucuk tahan lembap, serta atap & dinding yang kokoh.",
    faqs: [
      {
        q: "Apakah ada mitra tukang di area Saigon dan Tanjung Hulu?",
        a: "Ada, mitra tukang bangunan dan bengkel las kami menjangkau seluruh Pontianak Timur dengan jadwal survei cepat.",
      },
    ],
  },
  {
    slug: "pontianak-barat",
    name: "Pontianak Barat",
    regionLabel: "Kota Pontianak, Kalimantan Barat",
    metaTitle:
      "Jasa Tukang & Renovasi Rumah Pontianak Barat (Pal Lima, Sungai Beliung, Jeruju) | TukangPontianak",
    metaDesc:
      "Cari tukang bangunan, perbaikan atap, pasang keramik, atau renovasi rumah di Kec. Pontianak Barat (Pal Lima, Sungai Jawi Dalam/Luar, Sungai Beliung).",
    soilNote:
      "Di Pontianak Barat (Pal Lima, Sungai Beliung, Jeruju), permintaan renovasi rumah subsidi/cluster, pembuatan kanopi carport, dan perbaikan atap atau plafon sangat tinggi.",
    faqs: [
      {
        q: "Apakah melayani renovasi rumah tipe 36/45 di daerah Pal Lima?",
        a: "Ya, kami sangat sering menangani renovasi dapur belakang, kanopi, dan penambahan kamar untuk perumahan di Pontianak Barat.",
      },
    ],
  },
  {
    slug: "pontianak-utara",
    name: "Pontianak Utara",
    regionLabel: "Kota Pontianak, Kalimantan Barat",
    metaTitle:
      "Jasa Tukang & Bangun Rumah Pontianak Utara (Siantan, Batu Layang, Khatulistiwa) | TukangPontianak",
    metaDesc:
      "Jasa bangun rumah tanah gambut, bangun ruko, renovasi, dan tukang panggilan di Kec. Pontianak Utara (Siantan Hulu/Tengah/Hilir, Batu Layang).",
    soilNote:
      "Pontianak Utara (Siantan hingga Batu Layang) dikenal memiliki lapisan tanah gambut yang dalam. Kami menyarankan spesifikasi pondasi cerucuk yang padat, cakar ayam lebar, serta material dinding ringan (batako/hebel) agar rumah awet dan tidak miring.",
    faqs: [
      {
        q: "Apakah melayani pembangunan dari nol di Siantan dan Batu Layang?",
        a: "Ya, kami melayani bangun rumah, bangun ruko, maupun perbaikan pondasi dan rumah di seluruh wilayah Pontianak Utara.",
      },
    ],
  },
  {
    slug: "kubu-raya",
    name: "Kubu Raya",
    regionLabel: "Kabupaten Kubu Raya, Kalimantan Barat",
    metaTitle:
      "Jasa Tukang & Kontraktor Bangun Rumah Kubu Raya (Sungai Raya, Rasau, Ambawang) | TukangPontianak",
    metaDesc:
      "Jasa bangun rumah, renovasi, bangun ruko, dan tukang bangunan profesional di Kabupaten Kubu Raya. Ahli struktur tanah gambut & RAB transparan.",
    soilNote:
      "Kabupaten Kubu Raya merupakan kawasan pertumbuhan perumahan dan ruko tercepat di Kalbar. Sebagian besar lahannya berupa gambut dan rawa sehingga membutuhkan desain pondasi cerucuk + sloof beton yang terukur.",
    faqs: [
      {
        q: "Kecamatan mana saja di Kubu Raya yang dilayani?",
        a: "Kami melayani Sungai Raya, Sungai Raya Dalam, Kuala Dua, Arteri Supadio, Sungai Ambawang, Kakap, hingga Rasau Jaya.",
      },
    ],
  },
  {
    slug: "sungai-raya",
    name: "Sungai Raya",
    regionLabel: "Kubu Raya, Kalimantan Barat",
    metaTitle:
      "Jasa Tukang & Renovasi Rumah Sungai Raya (Serdam, Adisucipto, Arteri Supadio) | TukangPontianak",
    metaDesc:
      "Jasa tukang bangunan, renovasi dapur, kanopi, dan bangun rumah di Sungai Raya Dalam (Serdam), Jl. Adisucipto, dan Arteri Supadio Kubu Raya.",
    soilNote:
      "Koridor Sungai Raya Dalam (Serdam), Jl. Adisucipto, dan Arteri Supadio memiliki ratusan komplek hunian aktif. Mitra kami siap membantu renovasi rumah baru, pemasangan pagar/kanopi, hingga bangun ruko usaha.",
    faqs: [
      {
        q: "Apakah survei ke Sungai Raya Dalam (Serdam) gratis?",
        a: "Ya, wilayah Sungai Raya masih termasuk cakupan survei lokasi gratis dari tim TukangPontianak.",
      },
    ],
  },
  {
    slug: "mempawah",
    name: "Mempawah",
    regionLabel: "Kalimantan Barat",
    metaTitle:
      "Jasa Bangun Rumah, Ruko & Renovasi di Mempawah Kalbar | TukangPontianak",
    metaDesc:
      "Layanan kontraktor bangun rumah, bangun ruko, renovasi bangunan, dan pasang baja ringan di Kabupaten Mempawah, Kalimantan Barat.",
    soilNote:
      "Untuk proyek pembangunan rumah tinggal, ruko, atau gudang di wilayah Mempawah dan sekitarnya, tim kami menyediakan sistem borongan terstruktur lengkap dengan perhitungan RAB sebelum pengerjaan dimulai.",
    faqs: [
      {
        q: "Apakah menerima proyek bangun rumah atau ruko di Mempawah?",
        a: "Ya, untuk proyek skala menengah hingga besar (bangun rumah, ruko, atau renovasi total), tim kontraktor dan mitra kami siap melayani wilayah Mempawah.",
      },
    ],
  },
  {
    slug: "singkawang",
    name: "Singkawang",
    regionLabel: "Kalimantan Barat",
    metaTitle:
      "Jasa Kontraktor Bangun Rumah & Ruko di Singkawang Kalbar | TukangPontianak",
    metaDesc:
      "Cari jasa bangun rumah, bangun ruko, dan renovasi bangunan profesional di Kota Singkawang, Kalimantan Barat dengan RAB jelas dan bergaransi.",
    soilNote:
      "Kami melayani konsultasi perencanaan, estimasi RAB, dan pengerjaan proyek bangun rumah maupun ruko komersial di Kota Singkawang dan sekitarnya.",
    faqs: [
      {
        q: "Bagaimana cara memesan jasa bangun rumah di luar Kota Pontianak seperti Singkawang?",
        a: "Anda bisa konsultasikan kebutuhan dan ukuran bangunan lewat WhatsApp kami atau Simulator 3D terlebih dahulu, lalu kami jadwalkan survei dan penawaran RAB resmi.",
      },
    ],
  },
  {
    slug: "kalimantan-barat",
    name: "Kalimantan Barat",
    regionLabel: "Seluruh Wilayah Kalbar",
    metaTitle:
      "Jasa Tukang, Kontraktor Bangun Rumah & Ruko Kalimantan Barat | TukangPontianak",
    metaDesc:
      "Marketplace jasa tukang dan kontraktor bangun rumah, ruko, serta renovasi bangunan terpercaya di Pontianak dan Kalimantan Barat.",
    soilNote:
      "TukangPontianak hadir sebagai penghubung pemilik proyek dengan mitra tukang dan kontraktor berpengalaman di Kalimantan Barat — memahami kondisi lahan gambut, iklim tropis pesisir, serta standar harga material lokal Kalbar.",
    faqs: [
      {
        q: "Proyek apa saja yang dilayani di seluruh Kalimantan Barat?",
        a: "Untuk area Kota Pontianak & Kubu Raya kami melayani mulai dari perbaikan harian hingga bangun baru. Untuk kabupaten/kota lain di Kalbar kami fokus melayani proyek borongan bangun rumah, ruko, kantor, dan renovasi besar.",
      },
    ],
  },
];
