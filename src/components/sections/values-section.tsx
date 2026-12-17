import { Reveal } from "@/components/motion/reveal";
import { Container, Icon, Section } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ValuesSectionProps = SectionBaseProps & {
  values: Site["pages"]["about"]["values"];
};

export function ValuesSection({ id, tone = "default", values }: ValuesSectionProps) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <SectionHeader id={id} copy={values.copy} />
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.items.map((item) => (
            <div key={item.title} className="rounded-lg border bg-card p-5">
              <div className="mb-3 flex size-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Icon name={item.icon} className="size-5" />
              </div>
              <h3 className="font-heading text-base font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
