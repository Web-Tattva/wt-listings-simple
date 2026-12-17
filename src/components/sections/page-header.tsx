import { ChevronRight } from "lucide-react";
import { Fragment } from "react";

import { Container, SmartLink } from "@/components/primitives";

export type Crumb = {
  label: string;
  href?: string;
};

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  breadcrumbLabel: string;
  homeLabel: string;
  crumbs: Crumb[];
};

export function PageHeader({
  title,
  subtitle,
  breadcrumbLabel,
  homeLabel,
  crumbs,
}: PageHeaderProps) {
  return (
    <section className="border-b bg-surface py-8 sm:py-10">
      <Container className="space-y-3">
        <nav aria-label={breadcrumbLabel}>
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <li>
              <SmartLink href="/" className="hover:text-foreground hover:underline">
                {homeLabel}
              </SmartLink>
            </li>
            {crumbs.map((crumb) => (
              <Fragment key={crumb.label}>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  {crumb.href ? (
                    <SmartLink href={crumb.href} className="hover:text-foreground hover:underline">
                      {crumb.label}
                    </SmartLink>
                  ) : (
                    <span className="font-medium text-foreground" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              </Fragment>
            ))}
          </ol>
        </nav>

        <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        {subtitle ? <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{subtitle}</p> : null}
      </Container>
    </section>
  );
}
