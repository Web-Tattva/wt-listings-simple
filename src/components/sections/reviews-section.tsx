import { Star } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Badge, Container, Section } from "@/components/primitives";
import type { SectionCopy, Testimonial } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ReviewsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  reviews: Testimonial[];
  areaNames: Record<string, string>;
  sampleLabel: string;
};

export function ReviewsSection({
  id,
  tone = "default",
  copy,
  reviews,
  areaNames,
  sampleLabel,
}: ReviewsSectionProps) {
  if (reviews.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <SectionHeader id={id} copy={copy} />
        <Reveal className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={`${review.name}-${review.areaSlug}`} className="flex flex-col justify-between rounded-lg border bg-card p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-highlight" aria-label={`${review.rating} / 5`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  {review.sample ? (
                    <Badge variant="outline" className="text-[10px]">
                      {sampleLabel}
                    </Badge>
                  ) : null}
                </div>
                <p className="text-sm leading-relaxed text-foreground">&ldquo;{review.text}&rdquo;</p>
              </div>

              <div className="mt-4 border-t pt-3">
                <p className="font-heading text-sm font-semibold">{review.name}</p>
                <p className="text-xs text-muted-foreground">
                  {review.role} · {areaNames[review.areaSlug] ?? review.areaSlug}
                </p>
              </div>
            </article>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
