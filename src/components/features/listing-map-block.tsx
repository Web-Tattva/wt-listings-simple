"use client";

import { ExternalLink, MapPin } from "lucide-react";

import { HeavyEffect } from "@/components/motion/heavy-effect";
import { Button } from "@/components/ui/button";

import { MapPoster, type MapPinItem } from "./map-poster";

type ListingMapBlockProps = {
  pins: MapPinItem[];
  title: string;
  embedSrc: string;
  externalMapsHref: string;
  loadLabel: string;
  blockedLabel: string;
  openMapsLabel: string;
  pinLegend?: string;
  selectedSlug?: string | null;
  onSelectPin?: (slug: string) => void;
  heightClass?: string;
};

export function ListingMapBlock({
  pins,
  title,
  embedSrc,
  externalMapsHref,
  loadLabel,
  blockedLabel,
  openMapsLabel,
  pinLegend,
  selectedSlug,
  onSelectPin,
  heightClass = "h-80 sm:h-96",
}: ListingMapBlockProps) {
  return (
    <div className="space-y-3">
      <HeavyEffect
        poster={(activate, blockedReason) => (
          <div className="space-y-2">
            <MapPoster
              pins={pins}
              selectedSlug={selectedSlug}
              onSelectPin={onSelectPin}
              title={title}
              pinLegend={pinLegend}
              heightClass={heightClass}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                {!blockedReason ? (
                  <Button type="button" size="sm" variant="outline" className="h-9" onClick={activate}>
                    <MapPin className="mr-1.5 size-3.5" aria-hidden="true" />
                    {loadLabel}
                  </Button>
                ) : (
                  <span>{blockedLabel}</span>
                )}
              </div>
              <a
                href={externalMapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                {openMapsLabel}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      >
        <div className={`overflow-hidden rounded-lg border bg-surface ${heightClass}`}>
          <iframe
            title={title}
            src={embedSrc}
            className="size-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </HeavyEffect>
    </div>
  );
}
