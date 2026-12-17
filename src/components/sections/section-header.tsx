import { ArrowRight } from "lucide-react";

import { SmartLink } from "@/components/primitives";
import type { Link as LinkData, SectionCopy } from "@/lib/schema";

type SectionHeaderProps = {
  id: string;
  copy: SectionCopy;
  viewAll?: LinkData;
};

export function SectionHeader({ id, copy, viewAll }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-2">
        {copy.eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-wider text-highlight">{copy.eyebrow}</p>
        ) : null}
        <h2 id={id} className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          {copy.title}
        </h2>
        {copy.subtitle ? <p className="text-base text-muted-foreground">{copy.subtitle}</p> : null}
      </div>

      {viewAll ? (
        <SmartLink
          href={viewAll.href}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          {viewAll.label}
          <ArrowRight className="size-4" aria-hidden="true" />
        </SmartLink>
      ) : null}
    </div>
  );
}
