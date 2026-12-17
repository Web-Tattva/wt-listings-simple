import { MapPin } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Container, Section, SmartLink } from "@/components/primitives";
import type { Area, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type AreasSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  areas: Area[];
  listingCounts: Record<string, number>;
  countSuffix: string;
};

export function AreasSection({
  id,
  tone = "default",
  copy,
  areas,
  listingCounts,
  countSuffix,
}: AreasSectionProps) {
  if (areas.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <SectionHeader id={id} copy={copy} />
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => {
            const count = listingCounts[area.slug] ?? 0;
            return (
              <SmartLink
                key={area.slug}
                href={`/listings/?area=${encodeURIComponent(area.slug)}`}
                className="group flex flex-col justify-between rounded-lg border bg-card p-5 transition-shadow duration-200 hover:border-primary hover:shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-highlight">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {area.zone}
                    </span>
                    <span className="rounded bg-surface px-2 py-0.5 text-xs font-semibold text-foreground">
                      {count} {countSuffix}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold group-hover:text-primary">
                    {area.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{area.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                  <span>{area.branchAddress}</span>
                  <span className="font-semibold text-foreground shrink-0">{area.avgPriceLabel}</span>
                </div>
              </SmartLink>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}
