import fs from "node:fs/promises";
import path from "node:path";
import {
  DEFAULT_MATERIAL_PRICES,
  type MaterialPrices,
} from "@/lib/simulatorData";

const DATA_DIR = path.join(process.cwd(), "data");
const PRICE_FILE = path.join(DATA_DIR, "material-prices.json");

export async function getStoredPrices(): Promise<MaterialPrices> {
  try {
    const raw = await fs.readFile(PRICE_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<MaterialPrices>;
    const merged: MaterialPrices = { ...DEFAULT_MATERIAL_PRICES };
    for (const key of Object.keys(
      DEFAULT_MATERIAL_PRICES
    ) as (keyof MaterialPrices)[]) {
      const val = parsed[key];
      if (typeof val === "number" && Number.isFinite(val) && val >= 0) {
        merged[key] = Math.round(val);
      }
    }
    return merged;
  } catch {
    return { ...DEFAULT_MATERIAL_PRICES };
  }
}

export async function saveStoredPrices(
  input: Partial<MaterialPrices>
): Promise<MaterialPrices> {
  const current = await getStoredPrices();
  const next: MaterialPrices = { ...current };

  for (const key of Object.keys(
    DEFAULT_MATERIAL_PRICES
  ) as (keyof MaterialPrices)[]) {
    const val = input[key];
    if (typeof val === "number" && Number.isFinite(val) && val >= 0) {
      next[key] = Math.round(val);
    }
  }

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(PRICE_FILE, JSON.stringify(next, null, 2), "utf8");
  return next;
}

export async function resetStoredPrices(): Promise<MaterialPrices> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(
    PRICE_FILE,
    JSON.stringify(DEFAULT_MATERIAL_PRICES, null, 2),
    "utf8"
  );
  return { ...DEFAULT_MATERIAL_PRICES };
}
