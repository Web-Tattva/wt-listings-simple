/**
 * Data access layer. THE ONLY place that knows where content comes from.
 *
 * Today every function reads local JSON (content/*.json, data/*.json) and validates it
 * with the zod schemas in ./schema.ts. Later a backend can replace the bodies of these
 * functions without touching any page or component.
 *
 * Server-only: never import this file from a client component.
 */
import { z } from "zod";

import {
  areasSchema,
  faqsSchema,
  legalSchema,
  listingsSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  trustBadgesSchema,
  type Area,
  type Faq,
  type LegalKey,
  type LegalPage,
  type Listing,
  type ListingCardItem,
  type Site,
  type Stat,
  type TeamMember,
  type Testimonial,
  type TrustBadge,
  type UiStrings,
} from "./schema";
import { fillTemplate } from "./template";

function parse<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

function once<T>(load: () => Promise<T>): () => Promise<T> {
  let cached: Promise<T> | undefined;
  return () => {
    cached ??= load().catch((error: unknown) => {
      cached = undefined;
      throw error;
    });
    return cached;
  };
}

const loadSite = once(async () =>
  parse("content/site.json", siteSchema, (await import("@content/site.json")).default),
);
const loadLegal = once(async () =>
  parse("content/legal.json", legalSchema, (await import("@content/legal.json")).default),
);
const loadListings = once(async () =>
  parse("data/listings.json", listingsSchema, (await import("@data/listings.json")).default),
);
const loadAreas = once(async () =>
  parse("data/areas.json", areasSchema, (await import("@data/areas.json")).default),
);
const loadTeam = once(async () =>
  parse("data/team.json", teamSchema, (await import("@data/team.json")).default),
);
const loadTestimonials = once(async () =>
  parse("data/testimonials.json", testimonialsSchema, (await import("@data/testimonials.json")).default),
);
const loadFaqs = once(async () =>
  parse("data/faqs.json", faqsSchema, (await import("@data/faqs.json")).default),
);
const loadTrustBadges = once(async () =>
  parse("data/trust-badges.json", trustBadgesSchema, (await import("@data/trust-badges.json")).default),
);
const loadStats = once(async () =>
  parse("data/stats.json", statsSchema, (await import("@data/stats.json")).default),
);

/* -------------------------------------------------------------------------- */
/* Site & Legal                                                               */
/* -------------------------------------------------------------------------- */

export async function getSite(): Promise<Site> {
  return loadSite();
}

export async function getUi(): Promise<UiStrings> {
  return (await getSite()).ui;
}

export async function getLegalPages(): Promise<LegalPage[]> {
  const [site, legal] = await Promise.all([getSite(), loadLegal()]);
  const enabled = site.compliance.legalPages;
  const address = [
    site.contact.address.street,
    site.contact.address.locality,
    `${site.contact.address.city} ${site.contact.address.postalCode}`,
    site.contact.address.region,
    site.contact.address.country,
  ]
    .filter(Boolean)
    .join(", ");

  const vars: Record<string, string> = {
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    url: site.url,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    "contact.address": address,
    address,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
    "compliance.grievanceOfficer": site.compliance.grievanceOfficer
      ? `${site.compliance.grievanceOfficer.name} (${site.compliance.grievanceOfficer.email})`
      : site.contact.email,
  };

  return (Object.keys(legal) as LegalKey[])
    .filter((key) => enabled[key])
    .map((key) => ({
      ...legal[key],
      key,
      sections: legal[key].sections.map((section) => ({
        heading: section.heading,
        paragraphs: section.paragraphs.map((p) => fillTemplate(p, vars)),
      })),
    }));
}

export async function getLegalPage(slug: string): Promise<LegalPage | undefined> {
  return (await getLegalPages()).find((page) => page.slug === slug);
}

/* -------------------------------------------------------------------------- */
/* Listings & Directory                                                       */
/* -------------------------------------------------------------------------- */

export async function getListings(): Promise<Listing[]> {
  return loadListings();
}

export function toListingCardItem(listing: Listing, areaNames: Record<string, string>): ListingCardItem {
  return {
    slug: listing.slug,
    title: listing.title,
    summary: listing.summary,
    type: listing.type,
    purpose: listing.purpose,
    category: listing.category,
    status: listing.status,
    price: listing.price,
    priceLabel: listing.priceLabel,
    areaSlug: listing.areaSlug,
    address: listing.address,
    geo: listing.geo,
    specs: listing.specs.slice(0, 4),
    image: listing.images[0]!,
    areaName: areaNames[listing.areaSlug] ?? listing.areaSlug,
  };
}

export async function getListingCards(): Promise<ListingCardItem[]> {
  const [listings, areas] = await Promise.all([loadListings(), loadAreas()]);
  const areaNames = Object.fromEntries(areas.map((a) => [a.slug, a.name]));
  return listings.map((l) => toListingCardItem(l, areaNames));
}

export async function getFeaturedListings(limit = 6): Promise<ListingCardItem[]> {
  const cards = await getListingCards();
  const featured = cards.filter((item) => item.status === "featured" || item.status === "new");
  return (featured.length > 0 ? featured : cards).slice(0, limit);
}

export async function getListing(slug: string): Promise<Listing | undefined> {
  return (await loadListings()).find((item) => item.slug === slug);
}

export async function getSimilarListings(listing: Listing, limit = 3): Promise<ListingCardItem[]> {
  const cards = await getListingCards();
  return cards
    .filter((item) => item.slug !== listing.slug && item.status !== "sold")
    .sort((a, b) => {
      const aScore = (a.category === listing.category ? 2 : 0) + (a.areaSlug === listing.areaSlug ? 1 : 0);
      const bScore = (b.category === listing.category ? 2 : 0) + (b.areaSlug === listing.areaSlug ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}

export async function getAreas(): Promise<Area[]> {
  return loadAreas();
}

export async function getArea(slug: string): Promise<Area | undefined> {
  return (await loadAreas()).find((item) => item.slug === slug);
}

export async function getTeam(): Promise<TeamMember[]> {
  return loadTeam();
}

export async function getAgent(slug: string): Promise<TeamMember | undefined> {
  return (await loadTeam()).find((item) => item.slug === slug);
}

export async function getTrustBadges(): Promise<TrustBadge[]> {
  return loadTrustBadges();
}

export async function getStats(): Promise<Stat[]> {
  return loadStats();
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return loadTestimonials();
}

export async function getFaqs(): Promise<Faq[]> {
  return loadFaqs();
}
