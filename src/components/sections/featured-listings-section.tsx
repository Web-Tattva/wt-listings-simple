import { ListingCard } from "@/components/features/listing-card";
import { Reveal } from "@/components/motion/reveal";
import { Container, Section } from "@/components/primitives";
import type { Link as LinkData, ListingCardItem, SectionCopy, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type FeaturedListingsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  listings: ListingCardItem[];
  ui: UiStrings["listing"];
  viewDetailsLabel: string;
  viewAll?: LinkData;
  businessName: string;
};

export function FeaturedListingsSection({
  id,
  tone = "default",
  copy,
  listings,
  ui,
  viewDetailsLabel,
  viewAll,
  businessName,
}: FeaturedListingsSectionProps) {
  if (listings.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <SectionHeader id={id} copy={copy} viewAll={viewAll} />
        <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard
              key={listing.slug}
              listing={listing}
              ui={ui}
              viewDetailsLabel={viewDetailsLabel}
              businessName={businessName}
            />
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
