"use client";

import { useState } from "react";

import { ListingCard } from "@/components/features/listing-card";
import { MapPoster } from "@/components/features/map-poster";
import { Container, Section } from "@/components/primitives";
import type { ListingCardItem, SectionCopy, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type MapExplorerSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  listings: ListingCardItem[];
  ui: UiStrings["listing"];
  mapCopy: UiStrings["map"];
  viewAllLabel: string;
  viewDetailsLabel: string;
  businessName: string;
};

export function MapExplorerSection({
  id,
  tone = "default",
  copy,
  listings,
  ui,
  mapCopy,
  viewAllLabel,
  viewDetailsLabel,
  businessName,
}: MapExplorerSectionProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(listings[0]?.slug ?? null);
  const active = listings.find((l) => l.slug === selectedSlug) ?? listings[0];
  if (!active) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <SectionHeader id={id} copy={copy} viewAll={{ label: viewAllLabel, href: "/listings/?view=map" }} />
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MapPoster
              pins={listings.map((item) => ({
                slug: item.slug,
                title: item.title,
                priceLabel: item.priceLabel,
                areaName: item.areaName,
                lat: item.geo.lat,
                lng: item.geo.lng,
              }))}
              selectedSlug={active.slug}
              onSelectPin={setSelectedSlug}
              title={mapCopy.title}
              pinLegend={mapCopy.pinLegend}
              heightClass="h-80 lg:h-full lg:min-h-[380px]"
            />
          </div>
          <div className="lg:col-span-5">
            <ListingCard
              listing={active}
              ui={ui}
              viewDetailsLabel={viewDetailsLabel}
              businessName={businessName}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
