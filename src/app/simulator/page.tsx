import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SimulatorClient from "@/components/SimulatorClient";

export const metadata: Metadata = {
  title: "Simulator Denah 3D & RAB Rumah Pontianak | TukangPontianak",
  description:
    "Simulasi denah rumah 2D & 3D interaktif lengkap dengan perhitungan pondasi tanah gambut (cerucuk, cakar ayam, sloof) serta kalkulator harga bahan struktur di Pontianak.",
};

export default function SimulatorPage() {
  return (
    <>
      <Navbar />
      <SimulatorClient />
    </>
  );
}
