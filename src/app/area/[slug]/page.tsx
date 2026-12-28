import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  MessageCircle,
  ArrowRight,
  Box,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { getWaLink } from "@/lib/data";
import {
  BUSINESS_INFO,
  SEO_AREAS,
  SEO_SERVICES,
  SITE_URL,
} from "@/lib/seoData";

export function generateStaticParams() {
  return SEO_AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = SEO_AREAS.find((a) => a.slug === slug);
  if (!area) return {};

  return {
    title: area.metaTitle,
    description: area.metaDesc,
    alternates: {
      canonical: `${SITE_URL}/area/${area.slug}`,
    },
    openGraph: {
      title: area.metaTitle,
      description: area.metaDesc,
      url: `${SITE_URL}/area/${area.slug}`,
      locale: "id_ID",
      type: "website",
    },
  };
}

export default async function AreaSeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = SEO_AREAS.find((a) => a.slug === slug);
  if (!area) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: area.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const waHref = getWaLink(
    `Halo TukangPontianak, lokasi proyek saya di ${area.name}. Saya ingin konsultasi jasa tukang / bangun rumah.`
  );

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="min-h-screen bg-[#F7F6F0] pb-16">
        <section className="border-b border-[#073F32]/10 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
            <nav className="mb-4 flex items-center gap-2 text-xs font-semibold text-[#073F32]/65">
              <Link href="/" className="hover:text-[#FF791C]">
                Beranda
              </Link>
              <span>/</span>
              <span className="text-[#073F32]">Area {area.name}</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
              <MapPin className="h-3.5 w-3.5" />
              {area.regionLabel}
            </span>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[#073F32] sm:text-4xl">
              Jasa Tukang, Bangun Rumah &amp; Ruko di {area.name}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#073F32]/80">
              {area.metaDesc}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF791C] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#e56812]"
              >
                <MessageCircle className="h-4 w-4" />
                Pesan Tukang Area {area.name} ({BUSINESS_INFO.phoneDisplay})
              </a>
              <Link
                href="/simulator"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-5 py-3 text-sm font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
              >
                <Box className="h-4 w-4" />
                Simulasi Denah 3D &amp; RAB
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto mt-8 grid max-w-5xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-lg font-extrabold text-[#073F32]">
                Karakteristik Konstruksi di {area.name}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#073F32]/85">
                {area.soilNote}
              </p>

              <h3 className="mt-6 text-base font-extrabold text-[#073F32]">
                Layanan Tersedia di {area.name}
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {SEO_SERVICES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/layanan/${srv.slug}`}
                    className="flex items-start gap-2 rounded-2xl border border-[#073F32]/10 bg-[#F7F6F0] p-3 text-xs font-bold text-[#073F32] hover:border-[#FF791C]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{srv.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-lg font-extrabold text-[#073F32]">
                FAQ Jasa Tukang {area.name}
              </h2>
              <div className="mt-4 space-y-4">
                {area.faqs.map((faq) => (
                  <div key={faq.q} className="rounded-2xl bg-[#F7F6F0] p-4">
                    <h3 className="text-sm font-extrabold text-[#073F32]">
                      {faq.q}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#073F32]/80">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-base font-extrabold text-[#073F32]">
                Lokasi Kantor &amp; Google Maps
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#073F32]/80">
                {BUSINESS_INFO.fullAddress}
              </p>
              <div className="mt-3 overflow-hidden rounded-2xl border border-[#073F32]/15">
                <iframe
                  title="Lokasi Tukang Bangunan Pontianak"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  className="h-52 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF791C] hover:underline"
              >
                Petunjuk Arah Google Maps <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-sm font-extrabold text-[#073F32]">
                Beli &amp; Pre-Order Semen di {area.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#073F32]/75">
                Tersedia pengiriman Semen Conch PCC 50 kg (Rp 101.000/sak),
                Semen Rajawali &amp; Semen Tiga Roda ke wilayah {area.name}.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href="/preorder-semen"
                  className="rounded-xl bg-[#FF791C] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#e56812]"
                >
                  Pre-Order Semen
                </Link>
                <Link
                  href="/material/harga-semen-conch-pontianak"
                  className="rounded-xl bg-[#F7F6F0] px-3 py-1.5 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
                >
                  Conch
                </Link>
                <Link
                  href="/material/harga-semen-rajawali-pontianak"
                  className="rounded-xl bg-[#F7F6F0] px-3 py-1.5 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
                >
                  Rajawali
                </Link>
                <Link
                  href="/material/harga-semen-tiga-roda-pontianak"
                  className="rounded-xl bg-[#F7F6F0] px-3 py-1.5 text-xs font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
                >
                  Tiga Roda
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-sm font-extrabold text-[#073F32]">
                Cakupan Area Kalbar Lainnya
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {SEO_AREAS.filter((a) => a.slug !== area.slug).map((other) => (
                  <Link
                    key={other.slug}
                    href={`/area/${other.slug}`}
                    className="rounded-xl bg-[#F7F6F0] px-3 py-1.5 text-xs font-bold text-[#073F32] hover:bg-[#FF791C] hover:text-white"
                  >
                    {other.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
