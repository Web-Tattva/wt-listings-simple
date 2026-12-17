import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getLegalPage, getLegalPages, getSite } from "@/lib/data";
import { slugParams } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const pages = await getLegalPages();
  return slugParams(pages.map((p) => p.slug));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [site, page] = await Promise.all([getSite(), getLegalPage(slug)]);
  if (!page) return {};
  return pageMetadata(site, {
    title: page.title,
    description: page.description,
    path: `/legal/${page.slug}/`,
  });
}

export default async function LegalPageView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [site, page] = await Promise.all([getSite(), getLegalPage(slug)]);
  if (!page) notFound();

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={`Updated ${page.updated}`}
        breadcrumbLabel={site.ui.breadcrumb}
        homeLabel={site.ui.home}
        crumbs={[{ label: page.title }]}
      />
      <Section>
        <Container className="max-w-3xl space-y-8">
          {page.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-heading text-xl font-semibold">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </Container>
      </Section>
    </>
  );
}
