"use client";

import { GitCompareArrows, Trash2, X } from "lucide-react";

import { Image } from "@/components/primitives/image";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import { MAX_COMPARE_ITEMS, useCompareListings } from "@/lib/listing-storage";
import { listingPath } from "@/lib/routes";
import type { ListingCardItem, UiStrings } from "@/lib/schema";

type CompareBoardProps = {
  listings: ListingCardItem[];
  ui: UiStrings;
};

export function CompareBoard({ listings, ui }: CompareBoardProps) {
  const compare = useCompareListings();

  const selected = compare.slugs
    .map((slug) => listings.find((l) => l.slug === slug))
    .filter((x): x is ListingCardItem => Boolean(x));

  const availableToAdd = listings.filter((l) => !compare.slugs.includes(l.slug));

  const allSpecLabels = Array.from(
    new Set(selected.flatMap((item) => item.specs.map((s) => s.label))),
  );

  if (selected.length === 0) {
    return (
      <div className="space-y-6">
        <div className="rounded-lg border bg-card p-8 text-center">
          <GitCompareArrows className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-xl font-semibold">{ui.compare.emptyTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{ui.compare.emptyBody}</p>
          <Button asChild size="lg" className="mt-5 h-11">
            <SmartLink href="/listings/">{ui.compare.browseLabel}</SmartLink>
          </Button>
        </div>

        <div className="rounded-lg border bg-surface p-5">
          <p className="mb-3 text-sm font-semibold">{ui.compare.addPrompt}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {listings.slice(0, 3).map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => compare.toggle(item.slug)}
                className="flex items-center justify-between gap-3 rounded-md border bg-card p-3 text-left text-sm transition-colors hover:border-primary"
              >
                <span className="font-medium truncate">{item.title}</span>
                <span className="shrink-0 font-semibold text-primary">{item.priceLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{ui.compare.maxNote}</p>
        <div className="flex flex-wrap items-center gap-2">
          {selected.length < MAX_COMPARE_ITEMS && availableToAdd.length > 0 ? (
            <select
              aria-label={ui.compare.addPrompt}
              value=""
              onChange={(e) => {
                if (e.target.value) compare.toggle(e.target.value);
              }}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">+ {ui.compare.addPrompt}</option>
              {availableToAdd.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title} ({item.priceLabel})
                </option>
              ))}
            </select>
          ) : null}
          <Button type="button" variant="outline" size="sm" className="h-10" onClick={compare.clear}>
            <Trash2 className="mr-1.5 size-4" aria-hidden="true" />
            {ui.compare.clearAllLabel}
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b bg-surface">
              <th className="w-40 p-4 font-medium text-muted-foreground">
                {ui.compare.specFieldLabel}
              </th>
              {selected.map((item) => (
                <th key={item.slug} className="p-4 align-top">
                  <div className="space-y-2">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border bg-muted">
                      <Image image={item.image} sizes="260px" className="size-full object-cover" />
                      <Button
                        type="button"
                        size="icon"
                        variant="secondary"
                        className="absolute top-2 right-2 size-8"
                        aria-label={`${ui.compare.removeLabel} ${item.title}`}
                        onClick={() => compare.remove(item.slug)}
                      >
                        <X className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                    <SmartLink
                      href={listingPath(item.slug)}
                      className="block font-heading text-base font-semibold hover:text-primary hover:underline"
                    >
                      {item.title}
                    </SmartLink>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.priceFieldLabel}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4 font-heading text-base font-bold text-primary">
                  {item.priceLabel}
                </td>
              ))}
            </tr>
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.areaFieldLabel}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4">
                  {item.areaName}
                </td>
              ))}
            </tr>
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.purposeFieldLabel}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4">
                  {item.category} · {item.purpose}
                </td>
              ))}
            </tr>
            <tr>
              <th className="p-4 font-medium text-muted-foreground">{ui.compare.statusFieldLabel}</th>
              {selected.map((item) => (
                <td key={item.slug} className="p-4">
                  {ui.listing.badges[item.status]}
                </td>
              ))}
            </tr>
            {allSpecLabels.map((label) => (
              <tr key={label}>
                <th className="p-4 font-medium text-muted-foreground">{label}</th>
                {selected.map((item) => {
                  const found = item.specs.find((s) => s.label === label);
                  return (
                    <td key={item.slug} className="p-4">
                      {found?.value ?? "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <td className="p-4" />
              {selected.map((item) => (
                <td key={item.slug} className="p-4">
                  <Button asChild size="sm" variant="outline" className="h-9 w-full">
                    <SmartLink href={listingPath(item.slug)}>{ui.compare.viewListingLabel}</SmartLink>
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
