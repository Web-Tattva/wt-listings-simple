"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
import type { Area, UiStrings } from "@/lib/schema";

type HeroSearchBarProps = {
  areas: Pick<Area, "slug" | "name">[];
  purposes: string[];
  searchCopy: UiStrings["search"];
  budgetRanges: UiStrings["filters"]["budgetRanges"];
};

export function HeroSearchBar({ areas, purposes, searchCopy, budgetRanges }: HeroSearchBarProps) {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [area, setArea] = useState("");
  const [purpose, setPurpose] = useState("");
  const [budget, setBudget] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("q", keyword.trim());
    if (area) params.set("area", area);
    if (purpose) params.set("purpose", purpose);
    if (budget) params.set("budget", budget);
    const qs = params.toString();
    router.push(qs ? `/listings/?${qs}` : "/listings/");
  }

  return (
    <div className="rounded-lg border bg-card p-4 shadow-md sm:p-5">
      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <label htmlFor="hero-q" className="mb-1 block text-xs font-medium text-muted-foreground">
            {searchCopy.keywordLabel}
          </label>
          <input
            id="hero-q"
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder={searchCopy.keywordPlaceholder}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          />
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="hero-area" className="mb-1 block text-xs font-medium text-muted-foreground">
            {searchCopy.areaLabel}
          </label>
          <select
            id="hero-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">{searchCopy.allAreas}</option>
            {areas.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="hero-purpose" className="mb-1 block text-xs font-medium text-muted-foreground">
            {searchCopy.purposeLabel}
          </label>
          <select
            id="hero-purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">{searchCopy.allPurposes}</option>
            {purposes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="hero-budget" className="mb-1 block text-xs font-medium text-muted-foreground">
            {searchCopy.budgetLabel}
          </label>
          <select
            id="hero-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">{searchCopy.allBudgets}</option>
            {budgetRanges.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end sm:col-span-2 lg:col-span-1">
          <Button type="submit" size="lg" className="h-11 w-full px-3">
            <Search className="size-4 lg:mr-0 mr-2" aria-hidden="true" />
            <span className="lg:sr-only">{searchCopy.submitLabel}</span>
          </Button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t pt-3 text-xs">
        <span className="font-medium text-muted-foreground">{searchCopy.quickAreasLabel}</span>
        {areas.slice(0, 5).map((a) => (
          <SmartLink
            key={a.slug}
            href={`/listings/?area=${encodeURIComponent(a.slug)}`}
            className="rounded-full border bg-surface px-3 py-1 text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {a.name}
          </SmartLink>
        ))}
      </div>
    </div>
  );
}
