import type { Metadata } from "next";

import { ListingsExplorer } from "@/components/features/listings-explorer";
import { Container, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections, type SectionRender } from "@/components/sections/registry";
import { getAreas, getListingCards, getSite } from "@/lib/data";
import type { PAGE_SECTION_KEYS } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.listings.seo, path: "/listings/" });
}

export default async function ListingsPage() {
  const [site, listings, areas, shared] = await Promise.all([
    getSite(),
    getListingCards(),
    getAreas(),
    sharedSections(),
  ]);

  const { listings: pageCopy } = site.pages;

  const sections: Record<(typeof PAGE_SECTION_KEYS.listings)[number], SectionRender> = {
    ...shared,
    listingsExplorer: ({ tone, id }) => (
      <Section aria-labelledby={id} tone={tone}>
        <Container>
          <ListingsExplorer
            listings={listings}
            areas={areas.map((a) => ({ slug: a.slug, name: a.name }))}
            ui={site.ui}
            businessName={site.business.name}
          />
        </Container>
      </Section>
    ),
  };

  return (
    <>
      <PageHeader
        title={pageCopy.header.title}
        subtitle={pageCopy.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        homeLabel={site.ui.home}
        crumbs={[{ label: pageCopy.header.title }]}
      />
      <SectionList order={pageCopy.sections} sections={sections} />
    </>
  );
}
