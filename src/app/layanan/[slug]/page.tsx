import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  ArrowRight,
  Box,
  ShieldCheck,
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
  return SEO_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SEO_SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDesc,
    alternates: {
      canonical: `${SITE_URL}/layanan/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDesc,
      url: `${SITE_URL}/layanan/${service.slug}`,
      locale: "id_ID",
      type: "website",
    },
  };
}

export default async function ServiceSeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SEO_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const waHref = getWaLink(
    `Halo TukangPontianak, saya tertarik dengan layanan "${service.title}". Mohon info estimasi biaya dan jadwal survei lokasi.`
  );

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="min-h-screen bg-[#F7F6F0] pb-16">
        {/* Hero */}
        <section className="border-b border-[#073F32]/10 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
            <nav className="mb-4 flex items-center gap-2 text-xs font-semibold text-[#073F32]/65">
              <Link href="/" className="hover:text-[#FF791C]">
                Beranda
              </Link>
              <span>/</span>
              <span className="text-[#073F32]">{service.title}</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7F0] px-3 py-1 text-xs font-bold text-[#FF791C]">
              <MapPin className="h-3.5 w-3.5" />
              Melayani Pontianak, Kubu Raya &amp; Kalimantan Barat
            </span>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[#073F32] sm:text-4xl">
              {service.heroTitle}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#073F32]/80">
              {service.heroSubtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF791C] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#e56812]"
              >
                <MessageCircle className="h-4 w-4" />
                Konsultasi &amp; Survei Gratis ({BUSINESS_INFO.phoneDisplay})
              </a>
              <Link
                href="/simulator"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#073F32]/20 bg-[#F7F6F0] px-5 py-3 text-sm font-bold text-[#073F32] hover:bg-[#073F32] hover:text-white"
              >
                <Box className="h-4 w-4" />
                Hitung RAB di Simulator 3D
              </Link>
            </div>
          </div>
        </section>

        {/* Content */}
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF791C]">
                Perkiraan Biaya Pekerjaan
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#073F32]">
                {service.priceRange}
              </p>

              <h2 className="mt-6 text-base font-extrabold text-[#073F32]">
                Cakupan Pekerjaan
              </h2>
              <ul className="mt-3 space-y-2.5">
                {service.scopeList.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#073F32]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-lg font-extrabold text-[#073F32]">
                Pertanyaan yang Sering Diajukan
              </h2>
              <div className="mt-4 space-y-4">
                {service.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-2xl bg-[#F7F6F0] p-4"
                  >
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
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#073F32]">
                <ShieldCheck className="h-5 w-5 text-[#16A34A]" />
                Keunggulan TukangPontianak
              </h2>
              <ul className="mt-3 space-y-2.5">
                {service.whyUs.map((w) => (
                  <li
                    key={w}
                    className="flex items-start gap-2 text-sm text-[#073F32]/80"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF791C]" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl bg-[#073F32] p-4 text-white">
                <p className="text-xs font-bold text-[#FF791C]">
                  Alamat Workshop / Kantor Pontianak
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/90">
                  {BUSINESS_INFO.fullAddress}
                </p>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-white underline hover:text-[#FF791C]"
                >
                  Buka di Google Maps <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Area Internal Links */}
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-sm font-extrabold text-[#073F32]">
                Wilayah Layanan Pontianak &amp; Kalbar
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {SEO_AREAS.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/area/${area.slug}`}
                    className="rounded-xl bg-[#F7F6F0] px-3 py-1.5 text-xs font-bold text-[#073F32] hover:bg-[#FF791C] hover:text-white"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other Services */}
            <div className="rounded-3xl border border-[#073F32]/10 bg-white p-6">
              <h2 className="text-sm font-extrabold text-[#073F32]">
                Layanan Tukang Lainnya
              </h2>
              <ul className="mt-3 space-y-2 text-xs font-bold text-[#073F32]/85">
                {SEO_SERVICES.filter((s) => s.slug !== service.slug).map(
                  (other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/layanan/${other.slug}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#FF791C]"
                      >
                        <ArrowRight className="h-3.5 w-3.5 text-[#FF791C]" />
                        {other.title}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
