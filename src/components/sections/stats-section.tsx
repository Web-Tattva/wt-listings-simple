import { Reveal } from "@/components/motion/reveal";
import { Badge, Container, Section } from "@/components/primitives";
import type { SectionCopy, Stat } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type StatsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  stats: Stat[];
  sampleLabel: string;
};

export function StatsSection({ id, tone = "default", copy, stats, sampleLabel }: StatsSectionProps) {
  if (stats.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone} size="sm">
      <Container>
        <SectionHeader id={id} copy={copy} />
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border bg-card p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="font-heading text-3xl font-bold text-primary">{stat.value}</p>
                {stat.sample ? (
                  <Badge variant="outline" className="text-[10px]">
                    {sampleLabel}
                  </Badge>
                ) : null}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
