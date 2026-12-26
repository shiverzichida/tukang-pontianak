import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/adminAuth";
import {
  createInvoice,
  getInvoices,
  type InvoiceInput,
} from "@/lib/invoiceStore";

export async function GET() {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Hanya admin yang boleh mengakses daftar invoice." },
      { status: 401 }
    );
  }

  const invoices = await getInvoices();
  return NextResponse.json(invoices, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Hanya admin yang boleh membuat invoice." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as Partial<InvoiceInput>;
    if (!body.clientName || !body.clientName.trim()) {
      return NextResponse.json(
        { error: "Nama klien / perusahaan wajib diisi." },
        { status: 400 }
      );
    }
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Minimal harus ada 1 item pada invoice." },
        { status: 400 }
      );
    }

    const created = await createInvoice({
      invoiceNumber: body.invoiceNumber || "",
      issueDate: body.issueDate || new Date().toISOString().slice(0, 10),
      dueDate: body.dueDate,
      status: body.status || "Belum Lunas",
      clientName: body.clientName,
      clientAddress: body.clientAddress || "",
      clientPhone: body.clientPhone,
      projectCategory: body.projectCategory,
      projectVolumeSummary: body.projectVolumeSummary,
      items: body.items,
      dpAmount: body.dpAmount,
      profitAmount: body.profitAmount,
      bankInfo: body.bankInfo,
      notes: body.notes,
    });

    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal membuat invoice." },
      { status: 400 }
    );
  }
}
