import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/adminAuth";
import {
  deleteInvoice,
  getInvoiceById,
  updateInvoice,
  type InvoiceInput,
} from "@/lib/invoiceStore";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Hanya admin yang boleh mengakses invoice." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const invoice = await getInvoiceById(id);
  if (!invoice) {
    return NextResponse.json(
      { error: "Invoice tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json(invoice, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Hanya admin yang boleh mengubah invoice." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<InvoiceInput>;
    const updated = await updateInvoice(id, body);
    if (!updated) {
      return NextResponse.json(
        { error: "Invoice tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui invoice." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Hanya admin yang boleh menghapus invoice." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const deleted = await deleteInvoice(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Invoice tidak ditemukan." },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true });
}
