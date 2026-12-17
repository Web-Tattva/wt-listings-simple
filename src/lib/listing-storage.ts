"use client";

import { useCallback, useSyncExternalStore } from "react";

const SAVED_KEY = "wt-saved-listings";
const COMPARE_KEY = "wt-compare-listings";
export const MAX_COMPARE_ITEMS = 3;

const EMPTY_LIST: string[] = [];
const cache = new Map<string, { raw: string | null; parsed: string[] }>();

function getSnapshot(key: string): string[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(key);
    const hit = cache.get(key);
    if (hit && hit.raw === raw) return hit.parsed;
    if (!raw) {
      cache.set(key, { raw: null, parsed: EMPTY_LIST });
      return EMPTY_LIST;
    }
    const data = JSON.parse(raw);
    const parsed = Array.isArray(data) ? data.filter((x): x is string => typeof x === "string") : EMPTY_LIST;
    cache.set(key, { raw, parsed });
    return parsed;
  } catch {
    return EMPTY_LIST;
  }
}

function writeSlugs(key: string, slugs: string[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(slugs);
    window.localStorage.setItem(key, raw);
    cache.set(key, { raw, parsed: slugs });
    window.dispatchEvent(new CustomEvent("wt-storage-sync", { detail: { key } }));
  } catch {
    // ignore quota errors
  }
}

function subscribe(key: string, onChange: () => void) {
  const onSync = (e: Event) => {
    const detail = (e as CustomEvent<{ key?: string }>).detail;
    if (!detail?.key || detail.key === key) onChange();
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === key) onChange();
  };
  window.addEventListener("wt-storage-sync", onSync);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("wt-storage-sync", onSync);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSlugList(key: string, maxItems?: number) {
  const slugs = useSyncExternalStore(
    useCallback((cb) => subscribe(key, cb), [key]),
    useCallback(() => getSnapshot(key), [key]),
    () => EMPTY_LIST,
  );

  const toggle = useCallback(
    (slug: string): boolean => {
      const current = getSnapshot(key);
      if (current.includes(slug)) {
        writeSlugs(
          key,
          current.filter((s) => s !== slug),
        );
        return false;
      }
      if (maxItems && current.length >= maxItems) {
        return false;
      }
      writeSlugs(key, [...current, slug]);
      return true;
    },
    [key, maxItems],
  );

  const remove = useCallback(
    (slug: string) => {
      writeSlugs(
        key,
        getSnapshot(key).filter((s) => s !== slug),
      );
    },
    [key],
  );

  const clear = useCallback(() => {
    writeSlugs(key, []);
  }, [key]);

  return { slugs, toggle, remove, clear };
}

export function useSavedListings() {
  return useSlugList(SAVED_KEY);
}

export function useCompareListings() {
  return useSlugList(COMPARE_KEY, MAX_COMPARE_ITEMS);
}
