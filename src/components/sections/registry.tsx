/**
 * Section registry: lets site.json reorder sections per page.
 *
 * SectionList alternates background tone (default / surface) by position,
 * so any order in content/site.json looks right.
 */
import { Fragment, type ReactNode } from "react";

import {
  getAreas,
  getFaqs,
  getFeaturedListings,
  getListingCards,
  getSite,
  getStats,
  getTeam,
  getTestimonials,
  getTrustBadges,
} from "@/lib/data";
import type { SharedSectionKey } from "@/lib/schema";

import { AgentsSection } from "./agents-section";
import { AreasSection } from "./areas-section";
import { CtaSection } from "./cta-section";
import { FaqSection } from "./faq-section";
import { FeaturedListingsSection } from "./featured-listings-section";
import { MapExplorerSection } from "./map-explorer-section";
import { ReviewsSection } from "./reviews-section";
import { StatsSection } from "./stats-section";
import { TrustBadgesSection } from "./trust-badges";
import type { SectionTone } from "./types";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

export function SectionList<K extends string>({
  order,
  sections,
}: {
  order: readonly K[];
  sections: Record<K, SectionRender>;
}) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>
          {sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}
        </Fragment>
      ))}
    </>
  );
}

export async function sharedSections(): Promise<Record<SharedSectionKey, SectionRender>> {
  const [site, allListings, featuredListings, areas, badges, stats, reviews, agents, faqs] =
    await Promise.all([
      getSite(),
      getListingCards(),
      getFeaturedListings(6),
      getAreas(),
      getTrustBadges(),
      getStats(),
      getTestimonials(),
      getTeam(),
      getFaqs(),
    ]);

  const { ui, blocks, business } = site;
  const areaNames = Object.fromEntries(areas.map((a) => [a.slug, a.name]));
  const listingCounts = allListings.reduce<Record<string, number>>((acc, item) => {
    acc[item.areaSlug] = (acc[item.areaSlug] ?? 0) + 1;
    return acc;
  }, {});

  return {
    trustBadges: (ctx) => <TrustBadgesSection {...ctx} copy={blocks.trustBadges} badges={badges} />,
    featuredListings: (ctx) => (
      <FeaturedListingsSection
        {...ctx}
        copy={blocks.featuredListings}
        listings={featuredListings}
        ui={ui.listing}
        viewDetailsLabel={ui.viewDetails}
        viewAll={{ label: ui.viewAll, href: "/listings/" }}
        businessName={business.name}
      />
    ),
    areas: (ctx) => (
      <AreasSection
        {...ctx}
        copy={blocks.areas}
        areas={areas}
        listingCounts={listingCounts}
        countSuffix={ui.map.hubCountSuffix}
      />
    ),
    mapExplorer: (ctx) => (
      <MapExplorerSection
        {...ctx}
        copy={blocks.mapExplorer}
        listings={allListings.slice(0, 6)}
        ui={ui.listing}
        mapCopy={ui.map}
        viewAllLabel={ui.viewAll}
        viewDetailsLabel={ui.viewDetails}
        businessName={business.name}
      />
    ),
    stats: (ctx) => (
      <StatsSection {...ctx} copy={blocks.stats} stats={stats} sampleLabel={ui.sampleBadge} />
    ),
    reviews: (ctx) => (
      <ReviewsSection
        {...ctx}
        copy={blocks.reviews}
        reviews={reviews}
        areaNames={areaNames}
        sampleLabel={ui.sampleBadge}
      />
    ),
    agents: (ctx) => (
      <AgentsSection
        {...ctx}
        copy={blocks.agents}
        agents={agents}
        areaNames={areaNames}
        agentsUi={ui.agents}
        sampleLabel={ui.sampleBadge}
      />
    ),
    faq: (ctx) => <FaqSection {...ctx} copy={blocks.faq} faqs={faqs} />,
    cta: (ctx) => (
      <CtaSection {...ctx} copy={blocks.cta} externalLabel={ui.externalLinkSuffix} />
    ),
  };
}
