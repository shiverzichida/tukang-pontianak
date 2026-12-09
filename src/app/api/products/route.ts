import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/adminAuth";
import {
  createProduct,
  getProducts,
  type ProductInput,
} from "@/lib/productStore";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Hanya admin yang boleh menambah produk." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as Partial<ProductInput>;
    if (!body.name || !body.name.trim()) {
      return NextResponse.json(
        { error: "Nama produk wajib diisi." },
        { status: 400 }
      );
    }

    const created = await createProduct({
      name: body.name,
      category: body.category || "Lainnya",
      price: Number(body.price) || 0,
      unit: body.unit || "pcs",
      status: body.status || "Tersedia",
      description: body.description || "",
      imageUrl: body.imageUrl || "",
      featured: Boolean(body.featured),
      variants: Array.isArray(body.variants) ? body.variants : undefined,
    });

    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambah produk." },
      { status: 400 }
    );
  }
}
