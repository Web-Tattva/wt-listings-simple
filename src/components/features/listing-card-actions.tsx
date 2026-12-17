"use client";

import { Bookmark, GitCompareArrows, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MAX_COMPARE_ITEMS, useCompareListings, useSavedListings } from "@/lib/listing-storage";
import { fillTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";

type ListingCardActionsProps = {
  slug: string;
  title: string;
  priceLabel: string;
  areaName: string;
  businessName: string;
  saveLabel: string;
  savedLabel: string;
  compareLabel: string;
  comparedLabel: string;
  compareMaxNote: string;
  shareWhatsAppLabel: string;
  shareMessageTemplate: string;
};

export function ListingCardActions({
  slug,
  title,
  priceLabel,
  areaName,
  businessName,
  saveLabel,
  savedLabel,
  compareLabel,
  comparedLabel,
  compareMaxNote,
  shareWhatsAppLabel,
  shareMessageTemplate,
}: ListingCardActionsProps) {
  const saved = useSavedListings();
  const compare = useCompareListings();

  const isSaved = saved.slugs.includes(slug);
  const isCompared = compare.slugs.includes(slug);
  const compareFull = !isCompared && compare.slugs.length >= MAX_COMPARE_ITEMS;

  const shareText = fillTemplate(shareMessageTemplate, {
    title,
    price: priceLabel,
    area: areaName,
    business: businessName,
    url: typeof window !== "undefined" ? `${window.location.origin}/listings/${slug}/` : `/listings/${slug}/`,
  });

  return (
    <div className="flex items-center gap-1">
      <Button
        type="button"
        variant={isSaved ? "secondary" : "ghost"}
        size="icon"
        className={cn("size-9", isSaved && "text-primary")}
        aria-label={isSaved ? savedLabel : saveLabel}
        aria-pressed={isSaved}
        title={isSaved ? savedLabel : saveLabel}
        onClick={() => saved.toggle(slug)}
      >
        <Bookmark className={cn("size-4", isSaved && "fill-current")} aria-hidden="true" />
      </Button>

      <Button
        type="button"
        variant={isCompared ? "secondary" : "ghost"}
        size="icon"
        className={cn("size-9", isCompared && "text-primary")}
        aria-label={isCompared ? comparedLabel : compareFull ? compareMaxNote : compareLabel}
        aria-pressed={isCompared}
        disabled={compareFull}
        title={isCompared ? comparedLabel : compareFull ? compareMaxNote : compareLabel}
        onClick={() => compare.toggle(slug)}
      >
        <GitCompareArrows className="size-4" aria-hidden="true" />
      </Button>

      <a
        href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        aria-label={shareWhatsAppLabel}
        title={shareWhatsAppLabel}
      >
        <Share2 className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}
