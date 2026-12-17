"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import type { ImageData } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";

type ListingGalleryProps = {
  images: ImageData[];
  counterTemplate: string;
  openLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
};

export function ListingGallery({
  images,
  counterTemplate,
  openLabel,
  closeLabel,
  prevLabel,
  nextLabel,
}: ListingGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex = Math.min(activeIndex, images.length - 1);
  const current = images[safeIndex];

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, prev, next]);

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border bg-muted">
        <Image
          image={current}
          preload
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="size-full object-cover"
        />

        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          <span className="rounded bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
            {fillTemplate(counterTemplate, {
              current: String(safeIndex + 1),
              total: String(images.length),
            })}
          </span>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            className="h-9"
            onClick={() => setLightboxOpen(true)}
            aria-label={openLabel}
          >
            <Expand className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {images.length > 1 ? (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
          {images.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-current={i === safeIndex ? "true" : undefined}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-md border bg-muted transition-opacity",
                i === safeIndex ? "ring-2 ring-primary" : "opacity-75 hover:opacity-100",
              )}
            >
              <Image image={img} sizes="140px" className="size-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <Button
            type="button"
            size="icon"
            variant="secondary"
            className="fixed top-4 right-4 size-10"
            onClick={() => setLightboxOpen(false)}
            aria-label={closeLabel}
          >
            <X className="size-5" aria-hidden="true" />
          </Button>

          {images.length > 1 ? (
            <Button
              type="button"
              size="icon"
              variant="secondary"
              className="fixed left-4 top-1/2 size-10 -translate-y-1/2"
              onClick={prev}
              aria-label={prevLabel}
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </Button>
          ) : null}

          <div className="max-h-[85vh] max-w-5xl overflow-hidden rounded-lg">
            <Image image={current} sizes="100vw" className="max-h-[85vh] w-auto object-contain" />
          </div>

          {images.length > 1 ? (
            <Button
              type="button"
              size="icon"
              variant="secondary"
              className="fixed right-4 top-1/2 size-10 -translate-y-1/2"
              onClick={next}
              aria-label={nextLabel}
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
