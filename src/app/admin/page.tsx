import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AdminClient from "@/components/AdminClient";

export const metadata: Metadata = {
  title: "Admin Panel | TukangPontianak",
  robots: { index: false, follow: false },
};

async function AdminContent({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const sp = await searchParams;
  const initialTab =
    sp.tab === "invoices" || sp.tab === "simulator" || sp.tab === "products"
      ? sp.tab
      : "products";

  return <AdminClient initialTab={initialTab} />;
}

export default function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center bg-[#F7F6F0] text-sm font-semibold text-[#073F32]/70">
            Memuat panel admin...
          </div>
        }
      >
        <AdminContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
