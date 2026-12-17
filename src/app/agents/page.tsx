import type { Metadata } from "next";

import { AgentsSection } from "@/components/sections/agents-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections, type SectionRender } from "@/components/sections/registry";
import { getAreas, getSite, getTeam } from "@/lib/data";
import type { PAGE_SECTION_KEYS } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.agents.seo, path: "/agents/" });
}

export default async function AgentsPage() {
  const [site, agents, areas, shared] = await Promise.all([
    getSite(),
    getTeam(),
    getAreas(),
    sharedSections(),
  ]);

  const { agents: pageCopy } = site.pages;
  const areaNames = Object.fromEntries(areas.map((a) => [a.slug, a.name]));

  const sections: Record<(typeof PAGE_SECTION_KEYS.agents)[number], SectionRender> = {
    ...shared,
    agentsDirectory: (ctx) => (
      <AgentsSection
        {...ctx}
        copy={site.blocks.agents}
        agents={agents}
        areaNames={areaNames}
        agentsUi={site.ui.agents}
        sampleLabel={site.ui.sampleBadge}
      />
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
