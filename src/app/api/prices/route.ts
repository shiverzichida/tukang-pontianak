import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/adminAuth";
import {
  getStoredPrices,
  resetStoredPrices,
  saveStoredPrices,
} from "@/lib/priceStore";
import type { MaterialPrices } from "@/lib/simulatorData";

export async function GET() {
  const prices = await getStoredPrices();
  return NextResponse.json(prices, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(request: Request) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Hanya admin yang boleh mengubah harga bahan." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as Partial<MaterialPrices>;
    const updated = await saveStoredPrices(body);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: "Data harga tidak valid." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Hanya admin yang boleh mereset harga bahan." },
      { status: 401 }
    );
  }

  const reset = await resetStoredPrices();
  return NextResponse.json(reset);
}
