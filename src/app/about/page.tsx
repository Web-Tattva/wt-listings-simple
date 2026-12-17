import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections, type SectionRender } from "@/components/sections/registry";
import { StorySection } from "@/components/sections/story-section";
import { ValuesSection } from "@/components/sections/values-section";
import { getSite } from "@/lib/data";
import type { PAGE_SECTION_KEYS } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.about.seo, path: "/about/" });
}

export default async function AboutPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const { about } = site.pages;

  const sections: Record<(typeof PAGE_SECTION_KEYS.about)[number], SectionRender> = {
    ...shared,
    story: (ctx) => <StorySection {...ctx} story={about.story} />,
    values: (ctx) => <ValuesSection {...ctx} values={about.values} />,
  };

  return (
    <>
      <PageHeader
        title={about.header.title}
        subtitle={about.header.subtitle}
        breadcrumbLabel={site.ui.breadcrumb}
        homeLabel={site.ui.home}
        crumbs={[{ label: about.header.title }]}
      />
      <SectionList order={about.sections} sections={sections} />
    </>
  );
}
