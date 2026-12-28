import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  MapPin,
  ArrowRight,
  Box,
  Truck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import LiveMaterialPrice from "@/components/LiveMaterialPrice";
import { SEO_MATERIALS } from "@/lib/materialSeoData";
import { BUSINESS_INFO, SEO_SERVICES, SITE_URL } from "@/lib/seoData";

export function generateStaticParams() {
  return SEO_MATERIALS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = SEO_MATERIALS.find((m) => m.slug === slug);
  if (!item) return {};

  return {
    title: item.metaTitle,
    description: item.metaDesc,
    alternates: {
      canonical: `${SITE_URL}/material/${item.slug}`,
    },
    openGraph: {
      title: item.metaTitle,
      description: item.metaDesc,
      url: `${SITE_URL}/material/${item.slug}`,
      locale: "id_ID",
      type: "website",
    },
  };
}

export default async function MaterialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = SEO_MATERIALS.find((m) => m.slug === slug);
  if (!item) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: item.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const productSchema = item.schemaPrice
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: item.name,
        description: item.metaDesc,
        image: item.imageUrl ? `${SITE_URL}${item.imageUrl}` : undefined,
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/material/${item.slug}`,
          priceCurrency: "IDR",
          price: item.schemaPrice,
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "LocalBusiness",
            name: BUSINESS_INFO.name,
            telephone: BUSINESS_INFO.phoneIntl,
          },
        },
      }
    : null;

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}

      <main className="min-h-screen bg-[#F7F6F0] pb-16">
        <section className="border-b border-[#073F32]/10 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
            <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#073F32]/65">
              <Link href="/" className="hover:text-[#FF791C]">
                Beranda
              </Link>
              <span>/</span>
              <Link href="/material" className="hover:text-[#FF791C]">
                Bahan Bangunan
              </Link>
              <span>/</span>
              <span className="text-[#073F32]">{item.name}</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
              <MapPin className="h-3.5 w-3.5" />
              Siap Kirim Pontianak &amp; Kubu Raya
            </span>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[#073F32] sm:text-4xl">
              {item.heroTitle}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#073F32]/80">
              {item.heroDesc}
            </p>
          </div>
        </section>

        <div className="mx-auto mt-8 grid max-w-5xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            {item.imageUrl && (
              <div className="overflow-hidden rounded-3xl border border-[#073F32]/10 bg-white p-4">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="mx-auto max-h-80 w-auto rounded-2xl object-contain"
                />
              </div>
            )}
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-base font-extrabold text-[#073F32]">
                Spesifikasi &amp; Keunggulan Material
              </h2>
              <ul className="mt-3 space-y-2.5">
                {item.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-[#073F32]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-[#F7F6F0] p-4 text-xs leading-relaxed text-[#073F32]/85">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#FF791C]" />
                <span>{item.deliveryNote}</span>
              </div>
            </div>

            {/* FAQ */}
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-lg font-extrabold text-[#073F32]">
                Pertanyaan Seputar {item.name}
              </h2>
              <div className="mt-4 space-y-4">
                {item.faqs.map((faq) => (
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
            <LiveMaterialPrice
              priceKey={item.priceKey}
              staticPrice={item.schemaPrice}
              productId={item.productId}
              secondaryPriceKey={item.secondaryPriceKey}
              secondaryLabel={item.secondaryLabel}
              secondaryUnit={item.secondaryUnit}
              unit={item.unit}
              materialName={item.name}
            />

            <div className="rounded-3xl border border-[#073F32]/10 bg-[#073F32] p-6 text-white">
              <h2 className="text-base font-extrabold">
                Hitung Kebutuhan Bahan Otomatis
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                Masukkan ukuran rumah atau ruko di Simulator 3D untuk melihat
                estimasi jumlah {item.name} dan total biaya bangun.
              </p>
              <Link
                href="/simulator"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#073F32] hover:bg-[#F7F6F0]"
              >
                <Box className="h-4 w-4 text-[#FF791C]" />
                Buka Simulator 3D &amp; RAB
              </Link>
              <p className="mt-3 text-[11px] text-white/70">
                Alamat Pontianak: {BUSINESS_INFO.fullAddress}
              </p>
            </div>

            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-sm font-extrabold text-[#073F32]">
                Bahan Bangunan &amp; Layanan Lainnya
              </h2>
              <ul className="mt-3 space-y-2 text-xs font-bold text-[#073F32]/85">
                {SEO_MATERIALS.filter((m) => m.slug !== item.slug).map(
                  (other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/material/${other.slug}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#FF791C]"
                      >
                        <ArrowRight className="h-3.5 w-3.5 text-[#FF791C]" />
                        {other.name}
                      </Link>
                    </li>
                  )
                )}
                <li className="pt-2 border-t border-[#073F32]/10">
                  <Link
                    href={`/layanan/${SEO_SERVICES[0].slug}`}
                    className="inline-flex items-center gap-1.5 text-[#073F32] hover:text-[#FF791C]"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-[#FF791C]" />
                    {SEO_SERVICES[0].title}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
