"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";

import { useMotionSettings } from "./motion-provider";

type HeavyEffectProps = {
  /** Render the static/poster fallback first, and when lite/reduced-motion/save-data are on. */
  poster: (activate: () => void, blockedReason: string | null) => ReactNode;
  /** Render the heavy effect only after activation and when not blocked. */
  children: ReactNode;
  active?: boolean;
  className?: string;
};

function subscribeMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getClientBlockReason(): string | null {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "reduced-motion";
  }
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) {
    return "save-data";
  }
  return null;
}

/**
 * Heavy effect wrapper:
 * - Always renders the static poster on initial paint (zero heavy JS/network on load).
 * - Loads heavy effect only on explicit user interaction (`activate()`).
 * - Stays on static poster when `features.lite`, `prefers-reduced-motion`, or `saveData` is on.
 */
export function HeavyEffect({
  poster,
  children,
  active: controlledActive = false,
  className,
}: HeavyEffectProps) {
  const { lite } = useMotionSettings();
  const [activated, setActivated] = useState(false);

  const clientBlock = useSyncExternalStore(subscribeMotion, getClientBlockReason, () => null);
  const blockedReason = lite ? "lite" : clientBlock;

  const isActive = (controlledActive || activated) && !blockedReason;

  return <div className={className}>{isActive ? children : poster(() => setActivated(true), blockedReason)}</div>;
}
