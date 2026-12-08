import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AdminClient from "@/components/AdminClient";

export const metadata: Metadata = {
  title: "Admin Panel | TukangPontianak",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <Navbar />
      <AdminClient />
    </>
  );
}
