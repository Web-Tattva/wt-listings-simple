"use client";

import { MapPin } from "lucide-react";

import { cn } from "@/lib/utils";

export type MapPinItem = {
  slug: string;
  title: string;
  priceLabel: string;
  areaName: string;
  lat: number;
  lng: number;
};

type MapPosterProps = {
  pins: MapPinItem[];
  selectedSlug?: string | null;
  onSelectPin?: (slug: string) => void;
  title: string;
  pinLegend?: string;
  heightClass?: string;
};

/**
 * Lightweight SVG pin locator map projected from lat/lng coordinates.
 * Works offline, renders instantaneously on cheap phones, and loads zero third-party tiles.
 */
export function MapPoster({
  pins,
  selectedSlug,
  onSelectPin,
  title,
  pinLegend,
  heightClass = "h-80 sm:h-96",
}: MapPosterProps) {
  const lats = pins.map((p) => p.lat);
  const lngs = pins.map((p) => p.lng);
  const minLat = lats.length ? Math.min(...lats) : 18.45;
  const maxLat = lats.length ? Math.max(...lats) : 18.65;
  const minLng = lngs.length ? Math.min(...lngs) : 73.75;
  const maxLng = lngs.length ? Math.max(...lngs) : 73.95;

  const latSpan = Math.max(0.02, maxLat - minLat);
  const lngSpan = Math.max(0.02, maxLng - minLng);

  const project = (lat: number, lng: number) => {
    const x = 12 + ((lng - minLng) / lngSpan) * 76;
    const y = 84 - ((lat - minLat) / latSpan) * 68;
    return { x, y };
  };

  const activePin = pins.find((p) => p.slug === selectedSlug) ?? pins[0];

  return (
    <div className={cn("relative w-full overflow-hidden rounded-lg border bg-surface", heightClass)}>
      {/* Minimal SVG road grid background */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full text-border"
        aria-hidden="true"
      >
        <defs>
          <pattern id="wt-map-grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.35" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#wt-map-grid)" />
        <path d="M 0 32 Q 45 28 100 38" fill="none" stroke="currentColor" strokeWidth="0.9" />
        <path d="M 28 0 Q 34 55 24 100" fill="none" stroke="currentColor" strokeWidth="0.9" />
        <path d="M 65 0 Q 62 50 74 100" fill="none" stroke="currentColor" strokeWidth="0.7" />
      </svg>

      <div className="sr-only">{title}</div>

      {/* Interactive pins */}
      {pins.map((pin) => {
        const { x, y } = project(pin.lat, pin.lng);
        const isSelected = activePin?.slug === pin.slug;
        return (
          <button
            key={pin.slug}
            type="button"
            onClick={() => onSelectPin?.(pin.slug)}
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-label={`${pin.title} – ${pin.priceLabel}`}
            aria-pressed={isSelected}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm transition-transform duration-150 focus-visible:z-20",
              isSelected
                ? "z-10 scale-105 border-primary bg-primary text-primary-foreground"
                : "bg-card text-foreground hover:z-10 hover:border-primary",
            )}
          >
            <MapPin className="size-3 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{pin.priceLabel}</span>
          </button>
        );
      })}

      {pinLegend ? (
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 rounded bg-card/95 px-2.5 py-1 text-xs text-muted-foreground border">
          {pinLegend}
        </div>
      ) : null}
    </div>
  );
}
