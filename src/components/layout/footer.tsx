import { BrandIcon, Container, Icon, SmartLink, type BrandIconName } from "@/components/primitives";
import type { LegalPage, Site } from "@/lib/schema";
import { copyrightText, formatAddress, mailtoHref, telHref } from "@/lib/site-utils";

import { SiteLogo } from "./site-logo";

type FooterProps = {
  site: Site;
  legalPages: Pick<LegalPage, "slug" | "title">[];
};

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function Footer({ site, legalPages }: FooterProps) {
  const { ui, footer, contact, business } = site;
  const socialEntries = Object.entries(contact.socials).filter(
    (entry): entry is [BrandIconName, string] => Boolean(entry[1]),
  );

  return (
    <footer className="border-t bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <SiteLogo site={site} homeLabel={ui.home} />
          <p className="text-sm text-muted-foreground">{business.description}</p>
          {socialEntries.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {socialEntries.map(([platform, url]) => (
                <li key={platform}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-10 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={`${platform} ${ui.externalLinkSuffix}`}
                  >
                    <BrandIcon name={platform} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-4 text-sm font-semibold">{column.title}</h2>
            <ul className="grid gap-2">
              {column.links.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <SmartLink href={link.href} className={linkClass} externalLabel={ui.externalLinkSuffix}>
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="mb-4 text-sm font-semibold">{ui.callNow}</h2>
          <ul className="grid gap-3 text-sm">
            <li>
              <a href={telHref(contact.phone)} className={`${linkClass} inline-flex gap-2`}>
                <Icon name="phone" className="size-4 translate-y-0.5 shrink-0" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={mailtoHref(contact.email)} className={`${linkClass} inline-flex gap-2 break-all`}>
                <Icon name="mail" className="size-4 translate-y-0.5 shrink-0" />
                {contact.email}
              </a>
            </li>
            <li className="inline-flex gap-2 text-muted-foreground">
              <Icon name="map-pin" className="size-4 translate-y-0.5 shrink-0" />
              <address className="not-italic">{formatAddress(site)}</address>
            </li>
          </ul>
          {legalPages.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t pt-3">
              {legalPages.map((page) => (
                <li key={page.slug}>
                  <SmartLink href={`/legal/${page.slug}`} className={linkClass}>
                    {page.title}
                  </SmartLink>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>

      <div className="border-t">
        <Container className="flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{copyrightText(site)}</p>
          <p>{contact.hoursDisplay}</p>
        </Container>
      </div>
    </footer>
  );
}
