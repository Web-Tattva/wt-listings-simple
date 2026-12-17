import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

import { ContactForm } from "@/components/features/contact-form";
import { ListingMapBlock } from "@/components/features/listing-map-block";
import { BrandIcon, Container, Section, type BrandIconName } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections, type SectionRender } from "@/components/sections/registry";
import { getAreas, getLegalPages, getListingCards, getSite } from "@/lib/data";
import type { PAGE_SECTION_KEYS } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo/metadata";
import { directionsHref, formatAddress, mailtoHref, mapEmbedSrc, telHref } from "@/lib/site-utils";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, { ...site.pages.contact.seo, path: "/contact/" });
}

export default async function ContactPage() {
  const [site, listings, areas, legalPages, shared] = await Promise.all([
    getSite(),
    getListingCards(),
    getAreas(),
    getLegalPages(),
    sharedSections(),
  ]);

  const { contact: pageCopy } = site.pages;
  const privacyPage = legalPages.find((p) => p.key === "privacy");
  const socialEntries = Object.entries(site.contact.socials).filter(
    (entry): entry is [BrandIconName, string] => Boolean(entry[1]),
  );

  const sections: Record<(typeof PAGE_SECTION_KEYS.contact)[number], SectionRender> = {
    ...shared,
    contactMain: ({ tone, id }) => (
      <Section aria-labelledby={id} tone={tone}>
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 id={id} className="font-heading text-2xl font-bold">
              {pageCopy.formTitle}
            </h2>
            <p className="text-sm text-muted-foreground">{pageCopy.formSubtitle}</p>
            <ContactForm
              copy={site.ui.form}
              listings={listings.map((l) => ({ slug: l.slug, title: l.title }))}
              endpoint={site.forms.endpoint}
              privacyHref={privacyPage ? `/legal/${privacyPage.slug}/` : undefined}
            />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border bg-card p-6 space-y-5">
              <h2 className="font-heading text-xl font-semibold">{pageCopy.detailsTitle}</h2>

              <dl className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-muted-foreground">{pageCopy.phoneLabel}</dt>
                    <dd>
                      <a href={telHref(site.contact.phone)} className="font-semibold hover:text-primary">
                        {site.contact.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-muted-foreground">{pageCopy.emailLabel}</dt>
                    <dd>
                      <a href={mailtoHref(site.contact.email)} className="font-semibold hover:text-primary break-all">
                        {site.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-muted-foreground">{pageCopy.addressLabel}</dt>
                    <dd className="text-foreground">{formatAddress(site)}</dd>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-muted-foreground">{pageCopy.hoursLabel}</dt>
                    <dd className="text-foreground">{site.contact.hoursDisplay}</dd>
                  </div>
                </div>
              </dl>

              {socialEntries.length > 0 ? (
                <div className="border-t pt-4">
                  <p className="mb-2 text-xs font-medium text-muted-foreground">{pageCopy.socialsLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {socialEntries.map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-10 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground"
                        aria-label={`${platform} ${site.ui.externalLinkSuffix}`}
                      >
                        <BrandIcon name={platform} className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </aside>
        </Container>
      </Section>
    ),
    map: ({ tone, id }) => (
      <Section aria-labelledby={id} tone={tone}>
        <Container className="space-y-4">
          <h2 id={id} className="font-heading text-2xl font-bold">
            {site.ui.map.title}
          </h2>
          <ListingMapBlock
            pins={areas.map((a) => ({
              slug: a.slug,
              title: a.name,
              priceLabel: a.avgPriceLabel,
              areaName: a.zone,
              lat: a.geo.lat,
              lng: a.geo.lng,
            }))}
            title={site.ui.map.title}
            embedSrc={mapEmbedSrc(site)}
            externalMapsHref={directionsHref(site)}
            loadLabel={site.ui.map.loadLabel}
            blockedLabel={site.ui.map.blockedLabel}
            openMapsLabel={site.ui.map.openMapsLabel}
            pinLegend={site.ui.map.pinLegend}
            heightClass="h-80 sm:h-96"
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
