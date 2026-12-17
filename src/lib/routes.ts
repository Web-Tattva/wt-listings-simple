/**
 * Static (non-dynamic) routes of the site. Used by the sitemap and by `pnpm validate`
 * to check that nav/footer links point at real pages.
 */
export const STATIC_ROUTES = [
  "/",
  "/listings",
  "/compare",
  "/agents",
  "/about",
  "/contact",
] as const;

export const EMPTY_STATIC_PARAM = "__empty";

export function slugParams(slugs: string[]): { slug: string }[] {
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: EMPTY_STATIC_PARAM }];
}

export function listingPath(slug: string): string {
  return `/listings/${slug}`;
}
