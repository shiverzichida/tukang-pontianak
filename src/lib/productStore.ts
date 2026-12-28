import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import {
  DEFAULT_PRODUCTS,
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  type MaterialProduct,
  type ProductCategory,
  type ProductStatus,
  type ProductVariant,
} from "@/lib/productTypes";

export {
  DEFAULT_PRODUCTS,
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  type MaterialProduct,
  type ProductCategory,
  type ProductStatus,
  type ProductVariant,
};

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCT_FILE = path.join(DATA_DIR, "products.json");

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "produk"
  );
}

async function writeProducts(products: MaterialProduct[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(PRODUCT_FILE, JSON.stringify(products, null, 2), "utf8");
}

export async function getProducts(): Promise<MaterialProduct[]> {
  try {
    const raw = await fs.readFile(PRODUCT_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const defaultMap = new Map(DEFAULT_PRODUCTS.map((d) => [d.id, d]));
      const mapped = (parsed as MaterialProduct[]).map((item) => {
        const def = defaultMap.get(item.id);
        if (
          item.id === "prod-cerucuk" &&
          def?.variants &&
          (!item.variants ||
            item.variants.length === 0 ||
            item.updatedAt === "2026-12-19T14:50:49.000Z")
        ) {
          return {
            ...def,
            imageUrl: item.imageUrl || def.imageUrl,
          };
        }
        if (
          item.id === "prod-semen" &&
          def &&
          (item.updatedAt === "2026-12-09T00:00:00.000Z" ||
            item.updatedAt === "2026-12-19T14:58:29.000Z" ||
            item.updatedAt === "2026-12-24T05:38:29.000Z" ||
            item.name === "Semen Portland (50 kg)")
        ) {
          return {
            ...def,
            imageUrl: item.imageUrl || def.imageUrl,
          };
        }
        if (!item.imageUrl && def?.imageUrl) {
          return { ...item, imageUrl: def.imageUrl };
        }
        return item;
      });
      const existingIds = new Set(mapped.map((p) => p.id));
      const newCategoryItems = DEFAULT_PRODUCTS.filter(
        (d) => d.category === "Kanopi & Pagar" && !existingIds.has(d.id)
      );
      if (newCategoryItems.length > 0) {
        const merged = [...mapped, ...newCategoryItems];
        await writeProducts(merged);
        return merged;
      }
      return mapped;
    }
    return [...DEFAULT_PRODUCTS];
  } catch {
    return [...DEFAULT_PRODUCTS];
  }
}

export interface ProductInput {
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  status: ProductStatus;
  description: string;
  imageUrl?: string;
  featured?: boolean;
  seoSlug?: string;
  variants?: ProductVariant[];
}

function sanitizeVariants(variants?: ProductVariant[]): ProductVariant[] | undefined {
  if (!Array.isArray(variants) || variants.length === 0) return undefined;
  const clean = variants
    .filter((v) => v && v.label && v.label.trim())
    .map((v, i) => ({
      id: (v.id || `var-${i + 1}-${crypto.randomBytes(2).toString("hex")}`).trim(),
      label: v.label.trim(),
      spec: (v.spec || "").trim(),
      price: Math.max(0, Math.round(Number(v.price) || 0)),
    }));
  return clean.length > 0 ? clean : undefined;
}

export async function createProduct(
  input: ProductInput
): Promise<MaterialProduct> {
  const products = await getProducts();
  const id = `prod-${crypto.randomBytes(4).toString("hex")}`;
  const cleanVariants = sanitizeVariants(input.variants);
  const basePrice = cleanVariants
    ? cleanVariants[0].price
    : Math.max(0, Math.round(Number(input.price) || 0));

  const product: MaterialProduct = {
    id,
    slug: `${slugify(input.name)}-${id.slice(-4)}`,
    name: input.name.trim(),
    category: PRODUCT_CATEGORIES.includes(input.category)
      ? input.category
      : "Lainnya",
    price: basePrice,
    unit: input.unit.trim() || "pcs",
    status: PRODUCT_STATUSES.includes(input.status) ? input.status : "Tersedia",
    description: (input.description || "").trim(),
    imageUrl: (input.imageUrl || "").trim(),
    featured: Boolean(input.featured),
    seoSlug: input.seoSlug?.trim() || undefined,
    variants: cleanVariants,
    updatedAt: new Date().toISOString(),
  };

  const next = [product, ...products];
  await writeProducts(next);
  return product;
}

export async function updateProduct(
  id: string,
  input: Partial<ProductInput>
): Promise<MaterialProduct | null> {
  const products = await getProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const existing = products[idx];
  const nextVariants =
    input.variants !== undefined
      ? sanitizeVariants(input.variants)
      : existing.variants;
  const nextPrice =
    input.price !== undefined
      ? Math.max(0, Math.round(Number(input.price) || 0))
      : nextVariants
        ? nextVariants[0].price
        : existing.price;

  const updated: MaterialProduct = {
    ...existing,
    name: input.name !== undefined ? input.name.trim() : existing.name,
    category:
      input.category && PRODUCT_CATEGORIES.includes(input.category)
        ? input.category
        : existing.category,
    price: nextVariants ? nextVariants[0].price : nextPrice,
    unit: input.unit !== undefined ? input.unit.trim() || "pcs" : existing.unit,
    status:
      input.status && PRODUCT_STATUSES.includes(input.status)
        ? input.status
        : existing.status,
    description:
      input.description !== undefined
        ? input.description.trim()
        : existing.description,
    imageUrl:
      input.imageUrl !== undefined ? input.imageUrl.trim() : existing.imageUrl,
    featured:
      input.featured !== undefined ? Boolean(input.featured) : existing.featured,
    variants: nextVariants,
    updatedAt: new Date().toISOString(),
  };

  products[idx] = updated;
  await writeProducts(products);
  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const products = await getProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;
  await writeProducts(filtered);
  return true;
}
