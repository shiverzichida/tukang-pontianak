export type SoilType = "gambut" | "keras";
export type BuildPackage = "pondasi" | "struktur" | "siap_huni";
export type HouseStyle = "minimalis" | "tropis_japanese" | "klasik_mewah";

export interface HouseStyleOption {
  id: HouseStyle;
  label: string;
  shortDesc: string;
  finishingRatePerM2: number;
}

export const HOUSE_STYLES: HouseStyleOption[] = [
  {
    id: "minimalis",
    label: "Rumah Minimalis Modern",
    shortDesc: "Garis tegas, fasad bersih, atap datar/miring modern",
    finishingRatePerM2: 950000,
  },
  {
    id: "tropis_japanese",
    label: "Rumah Tropis & Tropical Japanese",
    shortDesc: "Kisi-kisi kayu hangat, teritisan lebar, sejuk untuk iklim Pontianak",
    finishingRatePerM2: 1150000,
  },
  {
    id: "klasik_mewah",
    label: "Rumah Klasik & Mewah",
    shortDesc: "Pilar megah, lis profil klasik, fasad elegan & berkelas",
    finishingRatePerM2: 1450000,
  },
];

export interface HousePreset {
  id: string;
  label: string;
  desc: string;
  width: number;
  length: number;
  bedrooms: number;
  bathrooms: number;
}

export const HOUSE_PRESETS: HousePreset[] = [
  {
    id: "tipe36",
    label: "Tipe 36",
    desc: "6m × 6m • 2 Kamar Tidur, 1 KM",
    width: 6,
    length: 6,
    bedrooms: 2,
    bathrooms: 1,
  },
  {
    id: "tipe45",
    label: "Tipe 45",
    desc: "6m × 7.5m • 2 Kamar Tidur, 1 KM",
    width: 6,
    length: 7.5,
    bedrooms: 2,
    bathrooms: 1,
  },
  {
    id: "tipe50",
    label: "Tipe 50",
    desc: "7m × 7.2m • 2 Kamar Tidur, 1 KM",
    width: 7,
    length: 7.2,
    bedrooms: 2,
    bathrooms: 1,
  },
  {
    id: "tipe60",
    label: "Tipe 60",
    desc: "7.5m × 8m • 3 Kamar Tidur, 2 KM",
    width: 7.5,
    length: 8,
    bedrooms: 3,
    bathrooms: 2,
  },
  {
    id: "tipe70",
    label: "Tipe 70",
    desc: "8m × 8.8m • 3 Kamar Tidur, 2 KM",
    width: 8,
    length: 8.8,
    bedrooms: 3,
    bathrooms: 2,
  },
];

export interface MaterialPrices {
  cerucuk: number;
  batuSplit: number;
  pasir: number;
  semen: number;
  besiUtama: number;
  besiBegel: number;
  kawatPaku: number;
  papanMal: number;
  tanahTimbun: number;
  batakoHebel: number;
  atapBajaRingan: number;
  upahPerM2Lantai1: number;
  upahPerM2Lantai2: number;
}

export const DEFAULT_MATERIAL_PRICES: MaterialPrices = {
  cerucuk: 28000,
  batuSplit: 480000,
  pasir: 280000,
  semen: 101000,
  besiUtama: 105000,
  besiBegel: 52000,
  kawatPaku: 26000,
  papanMal: 32000,
  tanahTimbun: 350000,
  batakoHebel: 4200,
  atapBajaRingan: 285000,
  upahPerM2Lantai1: 900000,
  upahPerM2Lantai2: 1200000,
};

export interface MaterialPriceMeta {
  key: keyof MaterialPrices;
  label: string;
  unit: string;
  group: "pondasi" | "beton" | "dinding_atap" | "upah";
  hint: string;
}

export const MATERIAL_PRICE_META: MaterialPriceMeta[] = [
  {
    key: "cerucuk",
    label: "Kayu Cerucuk (Galam/Belian 4m)",
    unit: "/ batang",
    group: "pondasi",
    hint: "Tiang pancang penguat tanah gambut/rawa Pontianak",
  },
  {
    key: "tanahTimbun",
    label: "Tanah Timbun / Pasir Urug",
    unit: "/ rit",
    group: "pondasi",
    hint: "Untuk meninggikan lantai rumah dari genangan",
  },
  {
    key: "batuSplit",
    label: "Batu Split / Koral Cor",
    unit: "/ m³",
    group: "beton",
    hint: "Campuran beton tapak cakar ayam, sloof & kolom",
  },
  {
    key: "pasir",
    label: "Pasir Cor & Pasang",
    unit: "/ m³",
    group: "beton",
    hint: "Pasir bersih untuk cor beton dan plesteran",
  },
  {
    key: "semen",
    label: "Semen Conch (50 kg)",
    unit: "/ sak",
    group: "beton",
    hint: "Semen Conch PCC SNI 50kg standar struktur",
  },
  {
    key: "besiUtama",
    label: "Besi Beton Utama (Ø10/12)",
    unit: "/ batang",
    group: "beton",
    hint: "Tulangan utama tapak, sloof, kolom & ring balk",
  },
  {
    key: "besiBegel",
    label: "Besi Begel / Cincin (Ø6/8)",
    unit: "/ batang",
    group: "beton",
    hint: "Pengikat kerangka besi beton",
  },
  {
    key: "kawatPaku",
    label: "Kawat Bendrat & Paku",
    unit: "/ kg",
    group: "beton",
    hint: "Kawat pengikat besi & paku bekisting",
  },
  {
    key: "papanMal",
    label: "Papan Mal / Bekisting",
    unit: "/ lembar",
    group: "beton",
    hint: "Cetakan cor sloof, kolom & tapak",
  },
  {
    key: "batakoHebel",
    label: "Batako / Bata Ringan (Hebel)",
    unit: "/ buah",
    group: "dinding_atap",
    hint: "Dinding ringan cocok untuk tanah gambut",
  },
  {
    key: "atapBajaRingan",
    label: "Rangka Baja Ringan + Atap",
    unit: "/ m²",
    group: "dinding_atap",
    hint: "Rangka kanal C, reng & penutup atap spandek/metal",
  },
  {
    key: "upahPerM2Lantai1",
    label: "Upah Jasa Tukang (Bangunan 1 Lantai)",
    unit: "/ m²",
    group: "upah",
    hint: "Standar biaya jasa borongan tukang bangunan 1 lantai di Pontianak",
  },
  {
    key: "upahPerM2Lantai2",
    label: "Upah Jasa Tukang (Bangunan 2 Lantai)",
    unit: "/ m²",
    group: "upah",
    hint: "Standar biaya jasa borongan tukang bangunan 2 lantai di Pontianak",
  },
];

export interface SimulatorInput {
  width: number;
  length: number;
  landWidth: number;
  landLength: number;
  bedrooms: number;
  bathrooms: number;
  floors: 1 | 2;
  soilType: SoilType;
  houseStyle?: HouseStyle;
  pkg: BuildPackage;
  prices: MaterialPrices;
}

export interface RabLineItem {
  name: string;
  qty: number;
  unit: string;
  unitPrice: number;
  subtotal: number;
}

export interface RabResult {
  buildingArea: number;
  landArea: number;
  remainingLand: number;
  kdbPercent: number;
  foundationPoints: number;
  cerucukPerPoint: number;
  totalCerucuk: number;
  concreteVolumeM3: number;
  items: RabLineItem[];
  materialSubtotal: number;
  laborRateUsed: number;
  laborCost: number;
  totalCost: number;
  estimatedWeeks: string;
  termins: { label: string; percent: number; amount: number; desc: string }[];
}

export function calculateRAB(input: SimulatorInput): RabResult {
  const {
    width,
    length,
    landWidth,
    landLength,
    floors,
    soilType,
    pkg,
    prices,
  } = input;

  const footprint = +(width * length).toFixed(1);
  const buildingArea = +(footprint * floors).toFixed(1);
  const landArea = +(landWidth * landLength).toFixed(1);
  const remainingLand = +Math.max(0, landArea - footprint).toFixed(1);
  const kdbPercent =
    landArea > 0 ? Math.min(100, +((footprint / landArea) * 100).toFixed(1)) : 0;

  const colsX = Math.max(3, Math.ceil(width / 3) + 1);
  const colsZ = Math.max(3, Math.ceil(length / 3) + 1);
  const foundationPoints = colsX * colsZ;

  const cerucukPerPoint =
    soilType === "gambut"
      ? floors === 2
        ? 9
        : 6
      : floors === 2
        ? 4
        : 2;
  const totalCerucuk = foundationPoints * cerucukPerPoint;

  const perimeter = 2 * (width + length);
  const totalSloofLength = perimeter + width + length;

  const tapakSize = soilType === "gambut" ? (floors === 2 ? 1.1 : 0.85) : 0.7;
  const tapakThickness = floors === 2 ? 0.25 : 0.2;
  const volTapak = foundationPoints * tapakSize * tapakSize * tapakThickness;
  const volSloof = totalSloofLength * 0.15 * (floors === 2 ? 0.25 : 0.2);
  const volKolomRing =
    pkg === "pondasi"
      ? 0
      : foundationPoints * 3.2 * floors * 0.15 * 0.15 +
        totalSloofLength * floors * 0.12 * 0.15;

  const concreteVolumeM3 = +(volTapak + volSloof + volKolomRing).toFixed(2);

  const extraWallMortarSemen = pkg === "pondasi" ? 0 : Math.ceil(buildingArea * 0.9);
  const extraWallPasir = pkg === "pondasi" ? 0 : +(buildingArea * 0.12).toFixed(1);

  const semenQty = Math.ceil(concreteVolumeM3 * 7.5) + extraWallMortarSemen;
  const pasirQty = Math.ceil(concreteVolumeM3 * 0.55 + extraWallPasir);
  const splitQty = Math.ceil(concreteVolumeM3 * 0.8);

  const besiUtamaQty = Math.ceil(
    foundationPoints * 1.4 +
      totalSloofLength * 0.45 +
      (pkg === "pondasi" ? 0 : buildingArea * 0.55)
  );
  const besiBegelQty = Math.ceil(besiUtamaQty * 0.65);
  const kawatPakuQty = Math.ceil((besiUtamaQty + besiBegelQty) * 0.25);
  const papanMalQty = Math.ceil(
    totalSloofLength * 0.8 + (pkg === "pondasi" ? 0 : foundationPoints * 1.5 * floors)
  );
  const tanahTimbunQty =
    soilType === "gambut"
      ? Math.max(3, Math.ceil(footprint * 0.12))
      : Math.max(1, Math.ceil(footprint * 0.05));

  const items: RabLineItem[] = [
    {
      name: "Kayu Cerucuk (Pancang Gambut)",
      qty: totalCerucuk,
      unit: "batang",
      unitPrice: prices.cerucuk,
      subtotal: totalCerucuk * prices.cerucuk,
    },
    {
      name: "Tanah Timbun / Pasir Urug",
      qty: tanahTimbunQty,
      unit: "rit",
      unitPrice: prices.tanahTimbun,
      subtotal: tanahTimbunQty * prices.tanahTimbun,
    },
    {
      name: "Batu Split / Koral Cor",
      qty: splitQty,
      unit: "m³",
      unitPrice: prices.batuSplit,
      subtotal: splitQty * prices.batuSplit,
    },
    {
      name: "Pasir Cor & Pasang",
      qty: pasirQty,
      unit: "m³",
      unitPrice: prices.pasir,
      subtotal: pasirQty * prices.pasir,
    },
    {
      name: "Semen (50 kg)",
      qty: semenQty,
      unit: "sak",
      unitPrice: prices.semen,
      subtotal: semenQty * prices.semen,
    },
    {
      name: "Besi Beton Utama (Ø10/12)",
      qty: besiUtamaQty,
      unit: "batang",
      unitPrice: prices.besiUtama,
      subtotal: besiUtamaQty * prices.besiUtama,
    },
    {
      name: "Besi Begel / Cincin (Ø6/8)",
      qty: besiBegelQty,
      unit: "batang",
      unitPrice: prices.besiBegel,
      subtotal: besiBegelQty * prices.besiBegel,
    },
    {
      name: "Kawat Bendrat & Paku",
      qty: kawatPakuQty,
      unit: "kg",
      unitPrice: prices.kawatPaku,
      subtotal: kawatPakuQty * prices.kawatPaku,
    },
    {
      name: "Papan Mal / Bekisting",
      qty: papanMalQty,
      unit: "lembar",
      unitPrice: prices.papanMal,
      subtotal: papanMalQty * prices.papanMal,
    },
  ];

  if (pkg === "struktur" || pkg === "siap_huni") {
    const interiorPartitions = input.bedrooms * 3.2 + input.bathrooms * 2.2;
    const wallArea = Math.ceil(
      (perimeter + interiorPartitions) * 3.0 * floors * 0.85
    );
    const batakoQty = wallArea * 13;
    items.push({
      name: "Batako / Bata Ringan (Dinding)",
      qty: batakoQty,
      unit: "buah",
      unitPrice: prices.batakoHebel,
      subtotal: batakoQty * prices.batakoHebel,
    });
  }

  if (pkg === "siap_huni") {
    const roofArea = Math.ceil(footprint * 1.35);
    const styleOpt =
      HOUSE_STYLES.find((s) => s.id === (input.houseStyle || "minimalis")) ||
      HOUSE_STYLES[0];
    items.push({
      name: "Rangka Baja Ringan & Atap",
      qty: roofArea,
      unit: "m²",
      unitPrice: prices.atapBajaRingan,
      subtotal: roofArea * prices.atapBajaRingan,
    });
    items.push({
      name: `Paket Finishing ${styleOpt.label}`,
      qty: Math.ceil(buildingArea),
      unit: "m²",
      unitPrice: styleOpt.finishingRatePerM2,
      subtotal: Math.ceil(buildingArea) * styleOpt.finishingRatePerM2,
    });
  }

  const materialSubtotal = items.reduce((acc, item) => acc + item.subtotal, 0);

  const baseLaborRate =
    floors === 1 ? prices.upahPerM2Lantai1 : prices.upahPerM2Lantai2;
  const laborRateUsed =
    pkg === "pondasi" ? Math.round(baseLaborRate * 0.6) : baseLaborRate;

  const laborCost = Math.round(buildingArea * laborRateUsed);
  const totalCost = materialSubtotal + laborCost;

  const estimatedWeeks =
    pkg === "pondasi"
      ? floors === 2
        ? "4 – 5 Minggu"
        : "3 – 4 Minggu"
      : pkg === "struktur"
        ? floors === 2
          ? "10 – 14 Minggu"
          : "7 – 9 Minggu"
        : floors === 2
          ? "18 – 24 Minggu"
          : "12 – 16 Minggu";

  const t1 = Math.round(totalCost * 0.25);
  const t2 = Math.round(totalCost * 0.3);
  const t3 = Math.round(totalCost * 0.25);
  const t4 = totalCost - t1 - t2 - t3;

  const termins = [
    {
      label: "Termin 1 (DP 25%)",
      percent: 25,
      amount: t1,
      desc: "Persiapan lahan, pengadaan cerucuk & material awal",
    },
    {
      label: "Termin 2 (30%)",
      percent: 30,
      amount: t2,
      desc: "Pancang cerucuk, cor tapak cakar ayam & sloof selesai",
    },
    {
      label: "Termin 3 (25%)",
      percent: 25,
      amount: t3,
      desc: "Struktur utama / dinding & rangka atap terpasang",
    },
    {
      label: "Termin 4 (20%)",
      percent: 20,
      amount: t4,
      desc: "Finishing, inspeksi bersama & serah terima kunci",
    },
  ];

  return {
    buildingArea,
    landArea,
    remainingLand,
    kdbPercent,
    foundationPoints,
    cerucukPerPoint,
    totalCerucuk,
    concreteVolumeM3,
    items,
    materialSubtotal,
    laborRateUsed,
    laborCost,
    totalCost,
    estimatedWeeks,
    termins,
  };
}

export function formatRupiah(num: number): string {
  return "Rp" + Math.round(num).toLocaleString("id-ID");
}

export interface RoomRect {
  id: string;
  label: string;
  type: "bedroom" | "bathroom" | "kitchen" | "living";
  x: number;
  z: number;
  w: number;
  l: number;
}

export function generateFloorPlanRooms(
  width: number,
  length: number,
  bedrooms: number,
  bathrooms: number
): RoomRect[] {
  const rooms: RoomRect[] = [];
  const ktCount = Math.max(1, Math.min(6, Math.round(bedrooms)));
  const kmCount = Math.max(1, Math.min(4, Math.round(bathrooms)));

  const leftW = +(width * 0.44).toFixed(3);
  const rightX = leftW;
  const rightW = +(width - leftW).toFixed(3);

  // Left column: up to 3 bedrooms stacked front-to-back
  const leftCount = Math.min(ktCount, 3);
  const leftRoomL = +(length / leftCount).toFixed(3);
  for (let i = 0; i < leftCount; i++) {
    rooms.push({
      id: `kt-${i + 1}`,
      label: `KT ${i + 1}`,
      type: "bedroom",
      x: 0,
      z: +(i * leftRoomL).toFixed(3),
      w: leftW,
      l: leftRoomL,
    });
  }

  // Right-back zone: Kitchen (40% width) + Bathrooms (60% width split by kmCount)
  const backL = +(length * 0.34).toFixed(3);
  const kitchenW = +(rightW * 0.42).toFixed(3);
  rooms.push({
    id: "kitchen",
    label: "Dapur",
    type: "kitchen",
    x: rightX,
    z: 0,
    w: kitchenW,
    l: backL,
  });

  const kmZoneW = +(rightW - kitchenW).toFixed(3);
  const kmEachW = +(kmZoneW / kmCount).toFixed(3);
  for (let i = 0; i < kmCount; i++) {
    rooms.push({
      id: `km-${i + 1}`,
      label: kmCount === 1 ? "KM" : `KM ${i + 1}`,
      type: "bathroom",
      x: +(rightX + kitchenW + i * kmEachW).toFixed(3),
      z: 0,
      w: kmEachW,
      l: backL,
    });
  }

  // Right-front zone: extra bedrooms (if ktCount > 3) + Living Room
  const frontZ = backL;
  const frontL = +(length - backL).toFixed(3);
  const extraKt = ktCount - leftCount;

  if (extraKt <= 0) {
    rooms.push({
      id: "living",
      label: "R. Tamu & Keluarga",
      type: "living",
      x: rightX,
      z: frontZ,
      w: rightW,
      l: frontL,
    });
  } else {
    const extraStripL = +(frontL * 0.42).toFixed(3);
    const extraEachW = +(rightW / extraKt).toFixed(3);
    for (let i = 0; i < extraKt; i++) {
      rooms.push({
        id: `kt-${leftCount + i + 1}`,
        label: `KT ${leftCount + i + 1}`,
        type: "bedroom",
        x: +(rightX + i * extraEachW).toFixed(3),
        z: frontZ,
        w: extraEachW,
        l: extraStripL,
      });
    }
    rooms.push({
      id: "living",
      label: "R. Tamu",
      type: "living",
      x: rightX,
      z: +(frontZ + extraStripL).toFixed(3),
      w: rightW,
      l: +(frontL - extraStripL).toFixed(3),
    });
  }

  return rooms;
}
