import { HeroSearchBar } from "@/components/features/hero-search-bar";
import { Button, Container, Image, SmartLink } from "@/components/primitives";
import type { Area, Site } from "@/lib/schema";

type HeroSearchSectionProps = {
  hero: Site["pages"]["home"]["hero"];
  areas: Pick<Area, "slug" | "name">[];
  purposes: string[];
  searchCopy: Site["ui"]["search"];
  budgetRanges: Site["ui"]["filters"]["budgetRanges"];
  externalLabel: string;
};

/**
 * Above-the-fold hero with quick search bar. Never wrapped in <Reveal> so LCP stays instant.
 */
export function HeroSearchSection({
  hero,
  areas,
  purposes,
  searchCopy,
  budgetRanges,
  externalLabel,
}: HeroSearchSectionProps) {
  return (
    <section className="border-b bg-surface py-10 sm:py-14">
      <Container className="space-y-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-highlight">{hero.eyebrow}</p>
            <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {hero.title}
            </h1>
            <p className="max-w-xl text-base text-muted-foreground sm:text-lg">{hero.subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild size="lg" className="h-11">
                <SmartLink href={hero.primaryCta.href} externalLabel={externalLabel}>
                  {hero.primaryCta.label}
                </SmartLink>
              </Button>
              {hero.secondaryCta ? (
                <Button asChild size="lg" variant="outline" className="h-11">
                  <SmartLink href={hero.secondaryCta.href} externalLabel={externalLabel}>
                    {hero.secondaryCta.label}
                  </SmartLink>
                </Button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] overflow-hidden rounded-lg border bg-muted shadow-sm">
              <Image
                image={hero.image}
                preload
                noPlaceholder
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>

        <HeroSearchBar
          areas={areas}
          purposes={purposes}
          searchCopy={searchCopy}
          budgetRanges={budgetRanges}
        />
      </Container>
    </section>
  );
}
