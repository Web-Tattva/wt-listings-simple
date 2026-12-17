import type { Metadata } from "next";

import { HeroSearchSection } from "@/components/sections/hero-search-section";
import { SectionList, sharedSections, type SectionRender } from "@/components/sections/registry";
import { getAreas, getListingCards, getSite } from "@/lib/data";
import type { PAGE_SECTION_KEYS } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.home;
  return pageMetadata(site, { ...seo, path: "/", absoluteTitle: true });
}

export default async function HomePage() {
  const [site, areas, listings, shared] = await Promise.all([
    getSite(),
    getAreas(),
    getListingCards(),
    sharedSections(),
  ]);

  const { home } = site.pages;
  const purposes = Array.from(new Set(listings.map((item) => item.purpose)));

  const sections: Record<(typeof PAGE_SECTION_KEYS.home)[number], SectionRender> = {
    ...shared,
    hero: () => (
      <HeroSearchSection
        hero={home.hero}
        areas={areas.map((a) => ({ slug: a.slug, name: a.name }))}
        purposes={purposes}
        searchCopy={site.ui.search}
        budgetRanges={site.ui.filters.budgetRanges}
        externalLabel={site.ui.externalLinkSuffix}
      />
    ),
  };

  return <SectionList order={home.sections} sections={sections} />;
}
