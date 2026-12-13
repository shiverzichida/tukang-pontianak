import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { isAdminRequest } from "@/lib/adminAuth";
import { getInvoiceById } from "@/lib/invoiceStore";
import InvoicePrintClient from "@/components/InvoicePrintClient";

export const metadata: Metadata = {
  title: "Cetak Invoice | Admin TukangPontianak",
  robots: { index: false, follow: false },
};

async function InvoicePrintLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6F0] px-4">
        <div className="w-full max-w-md rounded-3xl border border-[#073F32]/15 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073F32] text-white">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-[#073F32]">
            Akses Khusus Admin
          </h1>
          <p className="mt-2 text-sm text-[#073F32]/70">
            Silakan masuk terlebih dahulu di halaman Admin untuk melihat dan
            mencetak invoice ini.
          </p>
          <Link
            href="/admin"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#FF791C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#e56812]"
          >
            Login di Halaman Admin
          </Link>
        </div>
      </div>
    );
  }

  const { id } = await params;
  const invoice = await getInvoiceById(id);

  if (!invoice) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6F0] px-4">
        <div className="w-full max-w-md rounded-3xl border border-[#073F32]/15 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-extrabold text-[#073F32]">
            Invoice Tidak Ditemukan
          </h1>
          <p className="mt-2 text-sm text-[#073F32]/70">
            Data invoice dengan ID tersebut tidak tersedia atau telah dihapus.
          </p>
          <Link
            href="/admin?tab=invoices"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#073F32] px-5 py-2.5 text-sm font-bold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Invoice
          </Link>
        </div>
      </div>
    );
  }

  return <InvoicePrintClient invoice={invoice} />;
}

export default function AdminInvoicePrintPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F6F0] text-sm font-semibold text-[#073F32]/70">
          Memuat dokumen invoice...
        </div>
      }
    >
      <InvoicePrintLoader params={params} />
    </Suspense>
  );
}
