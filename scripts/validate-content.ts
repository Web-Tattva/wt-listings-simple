/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error. Runs before every build.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { listingPath, STATIC_ROUTES } from "../src/lib/routes";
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
  type ImageData,
  type LegalKey,
} from "../src/lib/schema";

const root = process.cwd();
const errors: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const listings = load("data/listings.json", listingsSchema);
const areas = load("data/areas.json", areasSchema);
const team = load("data/team.json", teamSchema);
const trustBadges = load("data/trust-badges.json", trustBadgesSchema);
const stats = load("data/stats.json", statsSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const faqs = load("data/faqs.json", faqsSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (site && legal && listings && areas && team && trustBadges && stats && testimonials && faqs) {
  const live = !site.demoBadge.enabled;

  // Unique slugs
  for (const s of duplicates(listings.map((l) => l.slug))) {
    errors.push(`data/listings.json: duplicate slug "${s}"`);
  }
  for (const s of duplicates(areas.map((a) => a.slug))) {
    errors.push(`data/areas.json: duplicate slug "${s}"`);
  }
  for (const s of duplicates(team.map((m) => m.slug))) {
    errors.push(`data/team.json: duplicate slug "${s}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  // Cross-file references
  const areaSlugs = new Set(areas.map((a) => a.slug));
  const agentSlugs = new Set(team.map((m) => m.slug));

  for (const item of listings) {
    if (!areaSlugs.has(item.areaSlug)) {
      errors.push(`data/listings.json: "${item.slug}" references unknown areaSlug "${item.areaSlug}"`);
    }
    if (!agentSlugs.has(item.agentSlug)) {
      errors.push(`data/listings.json: "${item.slug}" references unknown agentSlug "${item.agentSlug}"`);
    }
    for (const img of item.images) {
      checkImage(`data/listings.json (${item.slug})`, img);
    }
  }

  for (const member of team) {
    for (const a of member.areas) {
      if (!areaSlugs.has(a)) {
        errors.push(`data/team.json: "${member.slug}" references unknown area "${a}"`);
      }
    }
    checkImage(`data/team.json (${member.slug})`, member.photo);
  }

  for (const review of testimonials) {
    if (!areaSlugs.has(review.areaSlug)) {
      errors.push(`data/testimonials.json: "${review.name}" references unknown areaSlug "${review.areaSlug}"`);
    }
  }

  checkImage("content/site.json (home.hero.image)", site.pages.home.hero.image);
  checkImage("content/site.json (about.story.image)", site.pages.about.story.image);
  checkImage("content/site.json (business.logo)", site.business.logo);

  // Internal route check
  const enabledLegal = (Object.keys(legal) as LegalKey[]).filter((k) => site.compliance.legalPages[k]);
  const knownRoutes = new Set<string>([
    ...STATIC_ROUTES,
    ...listings.map((l) => listingPath(l.slug)),
    ...enabledLegal.map((k) => `/legal/${legal[k].slug}`),
  ]);
  const normalize = (href: string) => {
    const path = href.split(/[?#]/)[0] ?? "/";
    return path === "/" ? "/" : path.replace(/\/+$/, "");
  };
  const allLinks = [
    ...site.nav.main,
    site.nav.cta,
    ...site.footer.columns.flatMap((c) => c.links),
    site.pages.home.hero.primaryCta,
    ...(site.pages.home.hero.secondaryCta ? [site.pages.home.hero.secondaryCta] : []),
    site.blocks.cta.primary,
    ...(site.blocks.cta.secondary ? [site.blocks.cta.secondary] : []),
  ];
  for (const link of allLinks) {
    if (link.href.startsWith("/")) {
      const n = normalize(link.href);
      if (!knownRoutes.has(n)) {
        errors.push(`content/site.json: internal link "${link.href}" does not match any static route`);
      }
    }
  }

  // Live mode guard
  if (live) {
    if (site.url.includes("example.com") || site.contact.email.includes("example.com")) {
      errors.push("Live mode: replace example.com URLs and email in content/site.json");
    }
    if ([...testimonials, ...team, ...stats, ...listings].some((x) => x.sample)) {
      errors.push("Live mode: remove sample: true items before disabling demoBadge");
    }
  }
}

if (errors.length > 0) {
  console.error("Content validation failed:\n");
  for (const err of errors) console.error(`- ${err}`);
  process.exit(1);
}

console.log("Content validation passed.");
