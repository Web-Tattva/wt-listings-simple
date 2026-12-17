"use client";

import { createContext, useContext, type ReactNode } from "react";

type MotionSettings = {
  /** site.json features.lite: disables CSS scroll reveals. */
  lite: boolean;
};

const MotionSettingsContext = createContext<MotionSettings>({ lite: false });

export function useMotionSettings(): MotionSettings {
  return useContext(MotionSettingsContext);
}

/**
 * Simple Clean motion provider: zero JS animation library.
 * Only passes `lite` preference to client components like HeavyEffect.
 */
export function MotionProvider({ lite, children }: MotionSettings & { children: ReactNode }) {
  return <MotionSettingsContext.Provider value={{ lite }}>{children}</MotionSettingsContext.Provider>;
}
