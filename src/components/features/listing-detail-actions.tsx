"use client";

import { Bookmark, GitCompareArrows, MessageCircle, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MAX_COMPARE_ITEMS, useCompareListings, useSavedListings } from "@/lib/listing-storage";
import { fillTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";

type ListingDetailActionsProps = {
  slug: string;
  title: string;
  priceLabel: string;
  areaName: string;
  businessName: string;
  whatsappNumber: string;
  whatsappLabel: string;
  saveLabel: string;
  savedLabel: string;
  compareLabel: string;
  comparedLabel: string;
  compareMaxNote: string;
  shareWhatsAppLabel: string;
  shareMessageTemplate: string;
  whatsappEnquiryTemplate: string;
};

export function ListingDetailActions({
  slug,
  title,
  priceLabel,
  areaName,
  businessName,
  whatsappNumber,
  whatsappLabel,
  saveLabel,
  savedLabel,
  compareLabel,
  comparedLabel,
  compareMaxNote,
  shareWhatsAppLabel,
  shareMessageTemplate,
  whatsappEnquiryTemplate,
}: ListingDetailActionsProps) {
  const saved = useSavedListings();
  const compare = useCompareListings();

  const isSaved = saved.slugs.includes(slug);
  const isCompared = compare.slugs.includes(slug);
  const compareFull = !isCompared && compare.slugs.length >= MAX_COMPARE_ITEMS;

  const digits = whatsappNumber.replace(/[^\d]/g, "");
  const enquiryText = fillTemplate(whatsappEnquiryTemplate, {
    title,
    price: priceLabel,
    area: areaName,
    business: businessName,
  });
  const shareText = fillTemplate(shareMessageTemplate, {
    title,
    price: priceLabel,
    area: areaName,
    business: businessName,
    url: typeof window !== "undefined" ? window.location.href : `/listings/${slug}/`,
  });

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button asChild size="lg" className="h-11 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
        <a
          href={`https://wa.me/${digits}?text=${encodeURIComponent(enquiryText)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="mr-2 size-4" aria-hidden="true" />
          {whatsappLabel}
        </a>
      </Button>

      <Button
        type="button"
        variant={isSaved ? "secondary" : "outline"}
        size="lg"
        className={cn("h-11", isSaved && "border-primary text-primary")}
        aria-pressed={isSaved}
        onClick={() => saved.toggle(slug)}
      >
        <Bookmark className={cn("mr-2 size-4", isSaved && "fill-current")} aria-hidden="true" />
        {isSaved ? savedLabel : saveLabel}
      </Button>

      <Button
        type="button"
        variant={isCompared ? "secondary" : "outline"}
        size="lg"
        className={cn("h-11", isCompared && "border-primary text-primary")}
        aria-pressed={isCompared}
        disabled={compareFull}
        title={compareFull ? compareMaxNote : undefined}
        onClick={() => compare.toggle(slug)}
      >
        <GitCompareArrows className="mr-2 size-4" aria-hidden="true" />
        {isCompared ? comparedLabel : compareLabel}
      </Button>

      <Button asChild variant="outline" size="lg" className="h-11">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Share2 className="mr-2 size-4" aria-hidden="true" />
          {shareWhatsAppLabel}
        </a>
      </Button>
    </div>
  );
}
