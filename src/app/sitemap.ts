import type { MetadataRoute } from "next";

import { getLegalPages, getListings, getSite } from "@/lib/data";
import { listingPath, STATIC_ROUTES } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site-utils";

// Required for output: "export" (metadata routes must be static).
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, listings, legalPages] = await Promise.all([getSite(), getListings(), getLegalPages()]);
  if (site.seo.noindex) return [];

  const lastModified = new Date();
  return [
    ...STATIC_ROUTES.map((path) => ({
      url: absoluteUrl(site, path),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...listings.map((listing) => ({
      url: absoluteUrl(site, listingPath(listing.slug)),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...legalPages.map((page) => ({
      url: absoluteUrl(site, `/legal/${page.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
