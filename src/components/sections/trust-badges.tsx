import { Reveal } from "@/components/motion/reveal";
import { Container, Icon, Section } from "@/components/primitives";
import type { SectionCopy, TrustBadge } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type TrustBadgesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  badges: TrustBadge[];
};

export function TrustBadgesSection({ id, tone = "default", copy, badges }: TrustBadgesSectionProps) {
  if (badges.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone} size="sm">
      <Container>
        <SectionHeader id={id} copy={copy} />
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((badge) => (
            <div key={badge.title} className="flex gap-3 rounded-lg border bg-card p-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Icon name={badge.icon} className="size-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading text-sm font-semibold">{badge.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{badge.text}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
