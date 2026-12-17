import { Reveal } from "@/components/motion/reveal";
import { Container, Image, Section } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type StorySectionProps = SectionBaseProps & {
  story: Site["pages"]["about"]["story"];
};

export function StorySection({ id, tone = "default", story }: StorySectionProps) {
  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            {story.eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-wider text-highlight">
                {story.eyebrow}
              </p>
            ) : null}
            <h2 id={id} className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {story.title}
            </h2>
            <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <Reveal className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-lg border bg-muted">
              <Image
                image={story.image}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="size-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
