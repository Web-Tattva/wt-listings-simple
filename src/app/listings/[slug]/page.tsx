import { Check, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/features/contact-form";
import { EmiCalculator } from "@/components/features/emi-calculator";
import { JsonLd } from "@/components/features/json-ld";
import { ListingCard } from "@/components/features/listing-card";
import { ListingDetailActions } from "@/components/features/listing-detail-actions";
import { ListingGallery } from "@/components/features/listing-gallery";
import { ListingMapBlock } from "@/components/features/listing-map-block";
import { Badge, Button, Container, Image, Section, SmartLink } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import {
  getAgent,
  getArea,
  getLegalPages,
  getListing,
  getListings,
  getSimilarListings,
  getSite,
} from "@/lib/data";
import { listingPath, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd, listingJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { telHref } from "@/lib/site-utils";
import { fillTemplate } from "@/lib/template";

export const dynamicParams = false;

export async function generateStaticParams() {
  const listings = await getListings();
  return slugParams(listings.map((l) => l.slug));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [site, listing] = await Promise.all([getSite(), getListing(slug)]);
  if (!listing) return {};

  const area = await getArea(listing.areaSlug);
  const vars = {
    title: listing.title,
    price: listing.priceLabel,
    area: area?.name ?? listing.areaSlug,
    business: site.business.name,
  };
  return pageMetadata(site, {
    title: fillTemplate(site.pages.listingDetail.titleTemplate, vars),
    description: fillTemplate(site.pages.listingDetail.descriptionTemplate, vars),
    path: listingPath(listing.slug),
  });
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [site, listing, legalPages] = await Promise.all([
    getSite(),
    getListing(slug),
    getLegalPages(),
  ]);
  if (!listing) notFound();

  const [area, agent, similar] = await Promise.all([
    getArea(listing.areaSlug),
    getAgent(listing.agentSlug),
    getSimilarListings(listing, 3),
  ]);

  const areaName = area?.name ?? listing.areaSlug;
  const privacyPage = legalPages.find((p) => p.key === "privacy");
  const { ui } = site;
  const embedSrc = `https://www.google.com/maps?q=${listing.geo.lat},${listing.geo.lng}&z=15&output=embed`;
  const externalMapsHref = `https://www.google.com/maps/search/?api=1&query=${listing.geo.lat},${listing.geo.lng}`;

  return (
    <>
      <JsonLd
        data={[
          listingJsonLd(site, listing),
          breadcrumbJsonLd(site, [
            { name: ui.home, path: "/" },
            { name: site.pages.listings.header.title, path: "/listings/" },
            { name: listing.title, path: listingPath(listing.slug) },
          ]),
        ]}
      />

      <PageHeader
        title={listing.title}
        subtitle={`${listing.priceLabel} · ${areaName} · ${listing.category} (${listing.purpose})`}
        breadcrumbLabel={ui.breadcrumb}
        homeLabel={ui.home}
        crumbs={[
          { label: site.pages.listings.header.title, href: "/listings/" },
          { label: listing.title },
        ]}
      />

      <Section>
        <Container className="grid gap-8 lg:grid-cols-12">
          {/* Main column */}
          <div className="space-y-8 lg:col-span-8">
            <ListingGallery
              images={listing.images}
              counterTemplate={ui.listing.galleryCounter}
              openLabel={ui.listing.lightboxOpen}
              closeLabel={ui.close}
              prevLabel={ui.listing.lightboxPrev}
              nextLabel={ui.listing.lightboxNext}
            />

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-surface p-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{ui.listing.badges[listing.status]}</Badge>
                  <Badge variant="outline">{listing.category}</Badge>
                  <Badge variant="secondary">{listing.purpose}</Badge>
                </div>
                <p className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl">
                  {listing.priceLabel}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  {listing.address}
                </p>
              </div>

              <ListingDetailActions
                slug={listing.slug}
                title={listing.title}
                priceLabel={listing.priceLabel}
                areaName={areaName}
                businessName={site.business.name}
                whatsappNumber={site.contact.whatsapp}
                whatsappLabel={ui.whatsapp}
                saveLabel={ui.listing.saveLabel}
                savedLabel={ui.listing.savedLabel}
                compareLabel={ui.listing.compareLabel}
                comparedLabel={ui.listing.comparedLabel}
                compareMaxNote={ui.listing.compareMaxNote}
                shareWhatsAppLabel={ui.listing.shareWhatsApp}
                shareMessageTemplate={ui.listing.shareMessageTemplate}
                whatsappEnquiryTemplate={ui.listing.whatsappEnquiryTemplate}
              />
            </div>

            <div className="space-y-3">
              <p className="text-base leading-relaxed text-foreground">{listing.description}</p>
            </div>

            {/* Specs table */}
            <div className="space-y-3">
              <h2 className="font-heading text-xl font-semibold">{ui.listing.specsHeading}</h2>
              <dl className="grid gap-3 rounded-lg border bg-card p-5 sm:grid-cols-2">
                {listing.specs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-2 border-b pb-2 text-sm last:border-b-0 sm:last:border-b">
                    <dt className="text-muted-foreground">{spec.label}</dt>
                    <dd className="font-semibold text-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              <h2 className="font-heading text-xl font-semibold">{ui.listing.highlightsHeading}</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {listing.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 rounded-md border bg-card p-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* EMI Calculator (property/vehicle) OR Day-wise Itinerary (tour) */}
            {listing.type === "tour" && listing.itinerary && listing.itinerary.length > 0 ? (
              <div className="space-y-3">
                <h2 className="font-heading text-xl font-semibold">{ui.listing.itineraryHeading}</h2>
                <div className="space-y-3">
                  {listing.itinerary.map((day) => (
                    <div key={day.day} className="rounded-lg border bg-card p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-highlight">
                        {ui.listing.dayLabel} {day.day}
                      </p>
                      <h3 className="mt-1 font-heading text-base font-semibold">{day.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{day.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : listing.emiEligible && (listing.type === "vehicle" || listing.type === "property") ? (
              <EmiCalculator price={listing.price} copy={ui.emi} />
            ) : null}

            {/* Map */}
            <div className="space-y-3">
              <h2 className="font-heading text-xl font-semibold">{ui.listing.mapHeading}</h2>
              <ListingMapBlock
                pins={[
                  {
                    slug: listing.slug,
                    title: listing.title,
                    priceLabel: listing.priceLabel,
                    areaName,
                    lat: listing.geo.lat,
                    lng: listing.geo.lng,
                  },
                ]}
                selectedSlug={listing.slug}
                title={ui.map.title}
                embedSrc={embedSrc}
                externalMapsHref={externalMapsHref}
                loadLabel={ui.map.loadLabel}
                blockedLabel={ui.map.blockedLabel}
                openMapsLabel={ui.map.openMapsLabel}
                heightClass="h-72"
              />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="space-y-3">
              <h2 className="font-heading text-xl font-semibold">{site.pages.listingDetail.enquiryTitle}</h2>
              <p className="text-sm text-muted-foreground">{site.pages.listingDetail.enquirySubtitle}</p>
              <ContactForm
                copy={ui.form}
                defaultListing={listing.title}
                endpoint={site.forms.endpoint}
                privacyHref={privacyPage ? `/legal/${privacyPage.slug}/` : undefined}
                kind="listing-enquiry"
              />
            </div>

            {agent ? (
              <div className="rounded-lg border bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-highlight">
                  {ui.listing.agentHeading}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="size-14 shrink-0 overflow-hidden rounded-full border bg-muted">
                    <Image image={agent.photo} sizes="56px" className="size-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold">{agent.name}</h3>
                    <p className="text-xs text-muted-foreground">{agent.role}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{agent.bio}</p>
                <div className="mt-4 flex gap-2">
                  <Button asChild size="sm" variant="outline" className="h-9 flex-1">
                    <a href={telHref(agent.phone)}>
                      <Phone className="mr-1.5 size-3.5" aria-hidden="true" />
                      {ui.agents.callLabel}
                    </a>
                  </Button>
                  <Button asChild size="sm" className="h-9 flex-1 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
                    <a
                      href={`https://wa.me/${agent.whatsapp.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {ui.agents.whatsappLabel}
                    </a>
                  </Button>
                </div>
              </div>
            ) : null}
          </aside>
        </Container>
      </Section>

      {similar.length > 0 ? (
        <Section tone="surface">
          <Container className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-2xl font-bold">{ui.listing.similarHeading}</h2>
              <SmartLink href="/listings/" className="text-sm font-semibold text-primary hover:underline">
                {ui.viewAll}
              </SmartLink>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <ListingCard
                  key={item.slug}
                  listing={item}
                  ui={ui.listing}
                  viewDetailsLabel={ui.viewDetails}
                  businessName={site.business.name}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
