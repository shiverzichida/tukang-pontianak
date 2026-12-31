import type { MetadataRoute } from "next";
import { SEO_AREAS, SEO_SERVICES, SITE_URL } from "@/lib/seoData";
import { SEO_MATERIALS } from "@/lib/materialSeoData";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/simulator`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/portofolio`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/material`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/preorder-semen`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SEO_SERVICES.map((srv) => ({
    url: `${SITE_URL}/layanan/${srv.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const materialRoutes: MetadataRoute.Sitemap = SEO_MATERIALS.map((mat) => ({
    url: `${SITE_URL}/material/${mat.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const areaRoutes: MetadataRoute.Sitemap = SEO_AREAS.map((area) => ({
    url: `${SITE_URL}/area/${area.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...materialRoutes, ...areaRoutes];
}
