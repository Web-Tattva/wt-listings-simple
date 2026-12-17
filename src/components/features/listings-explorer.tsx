"use client";

import { Bookmark, GitCompareArrows, LayoutGrid, List, Map as MapIcon, RotateCcw } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import { useCompareListings, useSavedListings } from "@/lib/listing-storage";
import type { Area, ListingCardItem, UiStrings } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";

import { ListingCard } from "./listing-card";
import { MapPoster } from "./map-poster";

type ListingsExplorerProps = {
  listings: ListingCardItem[];
  areas: Pick<Area, "slug" | "name">[];
  ui: UiStrings;
  businessName: string;
};

type ViewMode = "grid" | "list" | "map";

function ExplorerInner({ listings, areas, ui, businessName }: ListingsExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const saved = useSavedListings();
  const compare = useCompareListings();

  const q = searchParams.get("q") ?? "";
  const area = searchParams.get("area") ?? "";
  const purpose = searchParams.get("purpose") ?? "";
  const category = searchParams.get("category") ?? "";
  const budget = searchParams.get("budget") ?? "";
  const savedOnly = searchParams.get("saved") === "1";
  const sort = searchParams.get("sort") ?? "featured";
  const rawView = searchParams.get("view");
  const view: ViewMode = rawView === "list" || rawView === "map" ? rawView : "grid";

  const [selectedPinSlug, setSelectedPinSlug] = useState<string | null>(null);

  const purposes = useMemo(
    () => Array.from(new Set(listings.map((item) => item.purpose))),
    [listings],
  );
  const categories = useMemo(
    () => Array.from(new Set(listings.map((item) => item.category))),
    [listings],
  );

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `/listings/?${qs}` : "/listings/", { scroll: false });
  }

  function clearAll() {
    const next = new URLSearchParams();
    if (view !== "grid") next.set("view", view);
    const qs = next.toString();
    router.replace(qs ? `/listings/?${qs}` : "/listings/", { scroll: false });
  }

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const budgetObj = ui.filters.budgetRanges.find((b) => b.id === budget);

    const list = listings.filter((item) => {
      if (area && item.areaSlug !== area) return false;
      if (purpose && item.purpose !== purpose) return false;
      if (category && item.category !== category) return false;
      if (savedOnly && !saved.slugs.includes(item.slug)) return false;
      if (budgetObj) {
        if (item.price < budgetObj.min) return false;
        if (budgetObj.max !== null && item.price > budgetObj.max) return false;
      }
      if (needle) {
        const haystack = [
          item.title,
          item.summary,
          item.category,
          item.purpose,
          item.areaName,
          item.address,
          ...item.specs.map((s) => `${s.label} ${s.value}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      sorted.sort((a, b) => (a.status === "new" ? -1 : 1) - (b.status === "new" ? -1 : 1));
    } else {
      const rank = { featured: 0, new: 1, available: 2, sold: 3 };
      sorted.sort((a, b) => rank[a.status] - rank[b.status]);
    }
    return sorted;
  }, [listings, q, area, purpose, category, budget, savedOnly, sort, saved.slugs, ui.filters.budgetRanges]);

  const hasActiveFilters = Boolean(q || area || purpose || category || budget || savedOnly);
  const activePin =
    filtered.find((l) => l.slug === selectedPinSlug) ?? filtered[0] ?? null;

  return (
    <div className="space-y-6">
      {/* Dense filter bar */}
      <div className="rounded-lg border bg-card p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <label htmlFor="filter-q" className="mb-1 block text-xs font-medium text-muted-foreground">
              {ui.search.keywordLabel}
            </label>
            <input
              id="filter-q"
              type="search"
              value={q}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder={ui.search.keywordPlaceholder}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="filter-area" className="mb-1 block text-xs font-medium text-muted-foreground">
              {ui.search.areaLabel}
            </label>
            <select
              id="filter-area"
              value={area}
              onChange={(e) => updateParam("area", e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">{ui.search.allAreas}</option>
              {areas.map((a) => (
                <option key={a.slug} value={a.slug}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-category" className="mb-1 block text-xs font-medium text-muted-foreground">
              {ui.filters.categoryLabel}
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => updateParam("category", e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">{ui.filters.allCategories}</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-purpose" className="mb-1 block text-xs font-medium text-muted-foreground">
              {ui.search.purposeLabel}
            </label>
            <select
              id="filter-purpose"
              value={purpose}
              onChange={(e) => updateParam("purpose", e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">{ui.search.allPurposes}</option>
              {purposes.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-budget" className="mb-1 block text-xs font-medium text-muted-foreground">
              {ui.search.budgetLabel}
            </label>
            <select
              id="filter-budget"
              value={budget}
              onChange={(e) => updateParam("budget", e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">{ui.search.allBudgets}</option>
              {ui.filters.budgetRanges.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Toolbar row: count, saved toggle, sort, view toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-medium">
              {fillTemplate(ui.filters.resultsCount, {
                count: String(filtered.length),
                total: String(listings.length),
              })}
            </p>
            <Button
              type="button"
              size="sm"
              variant={savedOnly ? "default" : "outline"}
              className="h-9"
              aria-pressed={savedOnly}
              onClick={() => updateParam("saved", savedOnly ? "" : "1")}
            >
              <Bookmark className={cn("mr-1.5 size-3.5", savedOnly && "fill-current")} aria-hidden="true" />
              {ui.filters.savedOnlyLabel} ({saved.slugs.length})
            </Button>
            {hasActiveFilters ? (
              <Button type="button" size="sm" variant="ghost" className="h-9" onClick={clearAll}>
                <RotateCcw className="mr-1.5 size-3.5" aria-hidden="true" />
                {ui.filters.clearAll}
              </Button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2">
              <label htmlFor="filter-sort" className="text-xs font-medium text-muted-foreground">
                {ui.filters.sortLabel}
              </label>
              <select
                id="filter-sort"
                value={sort}
                onChange={(e) => updateParam("sort", e.target.value === "featured" ? "" : e.target.value)}
                className="h-9 rounded-md border border-input bg-background px-2.5 text-xs"
              >
                {ui.filters.sortOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="inline-flex rounded-md border bg-background p-0.5" role="group" aria-label="View mode">
              <Button
                type="button"
                size="sm"
                variant={view === "grid" ? "secondary" : "ghost"}
                className="h-8 px-2.5 text-xs"
                aria-pressed={view === "grid"}
                onClick={() => updateParam("view", "")}
              >
                <LayoutGrid className="mr-1 size-3.5" aria-hidden="true" />
                {ui.filters.viewGrid}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={view === "list" ? "secondary" : "ghost"}
                className="h-8 px-2.5 text-xs"
                aria-pressed={view === "list"}
                onClick={() => updateParam("view", "list")}
              >
                <List className="mr-1 size-3.5" aria-hidden="true" />
                {ui.filters.viewList}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={view === "map" ? "secondary" : "ghost"}
                className="h-8 px-2.5 text-xs"
                aria-pressed={view === "map"}
                onClick={() => updateParam("view", "map")}
              >
                <MapIcon className="mr-1 size-3.5" aria-hidden="true" />
                {ui.filters.viewMap}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Compare prompt bar */}
      {compare.slugs.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/30 bg-accent px-4 py-3 text-sm">
          <div className="flex items-center gap-2 font-medium text-accent-foreground">
            <GitCompareArrows className="size-4 text-primary" aria-hidden="true" />
            <span>
              {fillTemplate(ui.listing.compareBarPrompt, { count: String(compare.slugs.length) })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button type="button" size="sm" variant="ghost" className="h-9" onClick={compare.clear}>
              {ui.compare.clearAllLabel}
            </Button>
            <Button asChild size="sm" className="h-9">
              <SmartLink href="/compare/">{ui.listing.compareBarAction}</SmartLink>
            </Button>
          </div>
        </div>
      ) : null}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border bg-card p-10 text-center">
          <h3 className="font-heading text-lg font-semibold">{ui.filters.noResultsTitle}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{ui.filters.noResultsBody}</p>
          <Button type="button" className="mt-4 h-10" onClick={clearAll}>
            {ui.filters.clearAll}
          </Button>
        </div>
      ) : view === "map" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MapPoster
              pins={filtered.map((item) => ({
                slug: item.slug,
                title: item.title,
                priceLabel: item.priceLabel,
                areaName: item.areaName,
                lat: item.geo.lat,
                lng: item.geo.lng,
              }))}
              selectedSlug={activePin?.slug ?? null}
              onSelectPin={setSelectedPinSlug}
              title={ui.map.title}
              pinLegend={ui.map.pinLegend}
              heightClass="h-[420px] lg:h-[540px]"
            />
          </div>
          <div className="space-y-4 lg:col-span-5">
            {activePin ? (
              <ListingCard
                listing={activePin}
                ui={ui.listing}
                viewDetailsLabel={ui.viewDetails}
                businessName={businessName}
              />
            ) : null}
            <div className="grid max-h-[260px] gap-2 overflow-y-auto rounded-lg border bg-card p-3">
              {filtered.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setSelectedPinSlug(item.slug)}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-xs transition-colors",
                    activePin?.slug === item.slug
                      ? "border-primary bg-accent font-semibold"
                      : "hover:bg-surface",
                  )}
                >
                  <span className="truncate">{item.title}</span>
                  <span className="shrink-0 font-semibold text-primary">{item.priceLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : view === "list" ? (
        <div className="grid gap-4">
          {filtered.map((item, i) => (
            <ListingCard
              key={item.slug}
              listing={item}
              ui={ui.listing}
              viewDetailsLabel={ui.viewDetails}
              businessName={businessName}
              layout="list"
              priorityImage={i < 2}
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => (
            <ListingCard
              key={item.slug}
              listing={item}
              ui={ui.listing}
              viewDetailsLabel={ui.viewDetails}
              businessName={businessName}
              layout="grid"
              priorityImage={i < 3}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ListingsExplorer(props: ListingsExplorerProps) {
  return (
    <Suspense
      fallback={
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {props.listings.slice(0, 6).map((item, i) => (
            <ListingCard
              key={item.slug}
              listing={item}
              ui={props.ui.listing}
              viewDetailsLabel={props.ui.viewDetails}
              businessName={props.businessName}
              priorityImage={i < 3}
            />
          ))}
        </div>
      }
    >
      <ExplorerInner {...props} />
    </Suspense>
  );
}
