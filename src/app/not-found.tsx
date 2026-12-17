import { Button, Container, Section, SmartLink } from "@/components/primitives";
import { getSite } from "@/lib/data";

export default async function NotFound() {
  const site = await getSite();
  const { notFound: copy } = site.ui;

  return (
    <Section>
      <Container className="flex flex-col items-center py-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-highlight">404</p>
        <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">{copy.title}</h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">{copy.description}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-11">
            <SmartLink href="/">{copy.backHome}</SmartLink>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-11">
            <SmartLink href="/listings/">{site.nav.cta.label}</SmartLink>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
