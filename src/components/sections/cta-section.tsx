import { Button, Container, Section, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type CtaSectionProps = SectionBaseProps & {
  copy: Site["blocks"]["cta"];
  externalLabel: string;
};

export function CtaSection({ id, tone = "default", copy, externalLabel }: CtaSectionProps) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg border bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl space-y-2">
            {copy.eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-wider opacity-85">{copy.eyebrow}</p>
            ) : null}
            <h2 id={id} className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {copy.title}
            </h2>
            {copy.subtitle ? <p className="text-sm opacity-90 sm:text-base">{copy.subtitle}</p> : null}
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Button asChild size="lg" variant="secondary" className="h-11">
              <SmartLink href={copy.primary.href} externalLabel={externalLabel}>
                {copy.primary.label}
              </SmartLink>
            </Button>
            {copy.secondary ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <SmartLink href={copy.secondary.href} externalLabel={externalLabel}>
                  {copy.secondary.label}
                </SmartLink>
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
