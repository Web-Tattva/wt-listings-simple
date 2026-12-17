import { ChevronDown } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Container, Section } from "@/components/primitives";
import type { Faq, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type FaqSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  faqs: Faq[];
};

/**
 * Native <details> / <summary> accordion: zero Radix Accordion JS on page load.
 */
export function FaqSection({ id, tone = "default", copy, faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <SectionHeader id={id} copy={copy} />
        <Reveal className="divide-y rounded-lg border bg-card">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading text-sm font-semibold sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </div>
            </details>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
