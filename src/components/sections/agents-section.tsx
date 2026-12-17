import { Phone } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Badge, Button, Container, Image, Section } from "@/components/primitives";
import type { SectionCopy, TeamMember, UiStrings } from "@/lib/schema";
import { telHref } from "@/lib/site-utils";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type AgentsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  agents: TeamMember[];
  areaNames: Record<string, string>;
  agentsUi: UiStrings["agents"];
  sampleLabel: string;
};

export function AgentsSection({
  id,
  tone = "default",
  copy,
  agents,
  areaNames,
  agentsUi,
  sampleLabel,
}: AgentsSectionProps) {
  if (agents.length === 0) return null;

  return (
    <Section aria-labelledby={id} tone={tone}>
      <Container>
        <SectionHeader id={id} copy={copy} />
        <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <article key={agent.slug} className="flex flex-col overflow-hidden rounded-lg border bg-card">
              <div className="relative aspect-[4/3] w-full bg-muted">
                <Image
                  image={agent.photo}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="size-full object-cover"
                />
                {agent.sample ? (
                  <Badge variant="secondary" className="absolute top-2.5 right-2.5 text-[10px]">
                    {sampleLabel}
                  </Badge>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="space-y-1.5">
                  <h3 className="font-heading text-base font-semibold">{agent.name}</h3>
                  <p className="text-xs font-medium text-highlight">{agent.role}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{agent.bio}</p>
                  <p className="pt-1 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{agentsUi.areasLabel}: </span>
                    {agent.areas.map((a) => areaNames[a] ?? a).join(", ")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{agentsUi.licenseLabel}: </span>
                    {agent.licenseId}
                  </p>
                </div>

                <div className="flex items-center gap-2 border-t pt-3">
                  <Button asChild size="sm" variant="outline" className="h-9 flex-1">
                    <a href={telHref(agent.phone)}>
                      <Phone className="mr-1.5 size-3.5" aria-hidden="true" />
                      {agentsUi.callLabel}
                    </a>
                  </Button>
                  <Button asChild size="sm" className="h-9 flex-1 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
                    <a
                      href={`https://wa.me/${agent.whatsapp.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {agentsUi.whatsappLabel}
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
