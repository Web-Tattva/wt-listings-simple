import type { Metadata } from "next";

import { CompareBoard } from "@/components/features/compare-board";
import { Container, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections, type SectionRender } from "@/components/sections/registry";
import { getListingCards, getSite } from "@/lib/data";
import type { PAGE_SECTION_KEYS } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.compare.seo, path: "/compare/" });
}

export default async function ComparePage() {
  const [site, listings, shared] = await Promise.all([
    getSite(),
    getListingCards(),
    sharedSections(),
  ]);

  const { compare: pageCopy } = site.pages;

  const sections: Record<(typeof PAGE_SECTION_KEYS.compare)[number], SectionRender> = {
    ...shared,
    compareBoard: ({ tone, id }) => (
      <Section aria-labelledby={id} tone={tone}>
        <Container>
          <CompareBoard listings={listings} ui={site.ui} />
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
