"use client";

import { Menu, X } from "lucide-react";
import { useId, useRef } from "react";

import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import type { Link as LinkData } from "@/lib/schema";

import { NavLinks } from "./nav-links";

type MobileMenuProps = {
  links: LinkData[];
  cta: LinkData;
  title: string;
  openLabel: string;
  closeLabel: string;
  externalLabel: string;
  callLabel: string;
  telHref: string;
};

/**
 * Native HTML Popover API mobile drawer: zero Radix Dialog / Portal overhead on every page.
 */
export function MobileMenu({
  links,
  cta,
  title,
  openLabel,
  closeLabel,
  externalLabel,
  callLabel,
  telHref,
}: MobileMenuProps) {
  const id = useId();
  const popoverRef = useRef<HTMLDivElement>(null);

  const close = () => {
    popoverRef.current?.hidePopover?.();
  };

  return (
    <div className="lg:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-10"
        aria-label={openLabel}
        popoverTarget={id}
        popoverTargetAction="show"
      >
        <Menu className="size-6" aria-hidden="true" />
      </Button>

      <div
        id={id}
        ref={popoverRef}
        popover="auto"
        aria-label={title}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[85vw] max-w-sm border-l bg-background p-0 text-foreground shadow-lg backdrop:bg-black/45"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <span className="font-heading text-base font-semibold">{title}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-10"
              aria-label={closeLabel}
              popoverTarget={id}
              popoverTargetAction="hide"
            >
              <X className="size-5" aria-hidden="true" />
            </Button>
          </div>

          <nav aria-label={title} className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-6">
            <NavLinks
              links={links}
              className="flex flex-col gap-1"
              linkClassName="block rounded-md px-3 py-3 text-base"
              externalLabel={externalLabel}
              onNavigate={close}
            />
            <div className="mt-auto grid gap-3">
              <Button asChild size="lg" className="h-12">
                <SmartLink href={cta.href} externalLabel={externalLabel} onClick={close}>
                  {cta.label}
                </SmartLink>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12">
                <a href={telHref}>{callLabel}</a>
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
