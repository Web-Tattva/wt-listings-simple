/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss(preset) turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-container...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * "Simple Clean" style: crisp white layout, one accent colour, clear type, CSS transitions only.
 * - `tokens.colors` holds the neutral base (white, slate greys, text, borders).
 * - COLOR_PRESETS hold the accent colour set. Pick one in site.json `theme.colorPreset`
 *   (cobalt | emerald | terracotta).
 * - Fonts: ./fonts.ts (modern | classic).
 */
import type { ColorPresetName } from "./presets";

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  highlight: string;
  surface: string;
  whatsapp: string;
  "whatsapp-foreground": string;
};

type AccentKeys =
  | "primary"
  | "primary-foreground"
  | "accent"
  | "accent-foreground"
  | "ring"
  | "highlight"
  | "surface";

export type ColorPreset = {
  light: Pick<ColorScale, AccentKeys>;
  dark: Pick<ColorScale, AccentKeys>;
  og: Tokens["og"];
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    unit: string;
    section: string;
    sectionSm: string;
    container: string;
    gutter: string;
    header: string;
  };
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.996 0.002 250)",
      foreground: "oklch(0.2 0.025 255)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.2 0.025 255)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.2 0.025 255)",
      primary: "oklch(0.45 0.16 255)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.96 0.008 250)",
      "secondary-foreground": "oklch(0.26 0.03 255)",
      muted: "oklch(0.965 0.005 250)",
      "muted-foreground": "oklch(0.45 0.025 255)",
      accent: "oklch(0.95 0.025 255)",
      "accent-foreground": "oklch(0.25 0.06 255)",
      destructive: "oklch(0.55 0.21 27)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.48 0.14 155)",
      border: "oklch(0.91 0.008 250)",
      input: "oklch(0.87 0.01 250)",
      ring: "oklch(0.52 0.16 255)",
      highlight: "oklch(0.45 0.16 255)",
      surface: "oklch(0.975 0.006 255)",
      whatsapp: "oklch(0.46 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.16 0.018 255)",
      foreground: "oklch(0.96 0.005 250)",
      card: "oklch(0.2 0.02 255)",
      "card-foreground": "oklch(0.96 0.005 250)",
      popover: "oklch(0.2 0.02 255)",
      "popover-foreground": "oklch(0.96 0.005 250)",
      primary: "oklch(0.72 0.14 255)",
      "primary-foreground": "oklch(0.16 0.04 255)",
      secondary: "oklch(0.26 0.025 255)",
      "secondary-foreground": "oklch(0.96 0.005 250)",
      muted: "oklch(0.24 0.02 255)",
      "muted-foreground": "oklch(0.75 0.02 250)",
      accent: "oklch(0.28 0.04 255)",
      "accent-foreground": "oklch(0.95 0.01 255)",
      destructive: "oklch(0.65 0.19 25)",
      "destructive-foreground": "oklch(0.15 0.02 25)",
      success: "oklch(0.65 0.14 155)",
      border: "oklch(0.29 0.02 255)",
      input: "oklch(0.32 0.02 255)",
      ring: "oklch(0.72 0.14 255)",
      highlight: "oklch(0.72 0.14 255)",
      surface: "oklch(0.19 0.02 255)",
      whatsapp: "oklch(0.46 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "0.5rem",
  shadow: {
    light: {
      sm: "0 1px 2px oklch(0.2 0.02 255 / 0.05)",
      md: "0 4px 12px -2px oklch(0.2 0.02 255 / 0.08)",
      lg: "0 12px 28px -4px oklch(0.2 0.02 255 / 0.12)",
    },
    dark: {
      sm: "0 1px 2px oklch(0 0 0 / 0.3)",
      md: "0 6px 16px -2px oklch(0 0 0 / 0.4)",
      lg: "0 16px 36px -4px oklch(0 0 0 / 0.5)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "3.5rem",
    sectionSm: "2.25rem",
    container: "76rem",
    gutter: "1rem",
    header: "4rem",
  },
  og: {
    from: "#1e3a8a",
    to: "#1d4ed8",
    text: "#ffffff",
  },
  motion: {
    durationFast: "150ms",
    durationBase: "240ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  cobalt: {
    light: {
      primary: "oklch(0.45 0.16 255)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.95 0.025 255)",
      "accent-foreground": "oklch(0.25 0.06 255)",
      ring: "oklch(0.52 0.16 255)",
      highlight: "oklch(0.45 0.16 255)",
      surface: "oklch(0.975 0.006 255)",
    },
    dark: {
      primary: "oklch(0.72 0.14 255)",
      "primary-foreground": "oklch(0.16 0.04 255)",
      accent: "oklch(0.28 0.04 255)",
      "accent-foreground": "oklch(0.95 0.01 255)",
      ring: "oklch(0.72 0.14 255)",
      highlight: "oklch(0.72 0.14 255)",
      surface: "oklch(0.19 0.02 255)",
    },
    og: { from: "#1e3a8a", to: "#1d4ed8", text: "#ffffff" },
  },
  emerald: {
    light: {
      primary: "oklch(0.43 0.12 162)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.95 0.025 162)",
      "accent-foreground": "oklch(0.25 0.05 162)",
      ring: "oklch(0.5 0.12 162)",
      highlight: "oklch(0.43 0.12 162)",
      surface: "oklch(0.975 0.006 162)",
    },
    dark: {
      primary: "oklch(0.74 0.13 162)",
      "primary-foreground": "oklch(0.17 0.04 162)",
      accent: "oklch(0.28 0.035 162)",
      "accent-foreground": "oklch(0.95 0.01 162)",
      ring: "oklch(0.74 0.13 162)",
      highlight: "oklch(0.74 0.13 162)",
      surface: "oklch(0.19 0.02 162)",
    },
    og: { from: "#064e3b", to: "#047857", text: "#ffffff" },
  },
  terracotta: {
    light: {
      primary: "oklch(0.49 0.15 38)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.95 0.025 38)",
      "accent-foreground": "oklch(0.28 0.06 38)",
      ring: "oklch(0.55 0.15 38)",
      highlight: "oklch(0.49 0.15 38)",
      surface: "oklch(0.978 0.006 38)",
    },
    dark: {
      primary: "oklch(0.74 0.14 40)",
      "primary-foreground": "oklch(0.18 0.04 38)",
      accent: "oklch(0.29 0.04 38)",
      "accent-foreground": "oklch(0.95 0.01 38)",
      ring: "oklch(0.74 0.14 40)",
      highlight: "oklch(0.74 0.14 40)",
      surface: "oklch(0.2 0.02 38)",
    },
    og: { from: "#7c2d12", to: "#c2410c", text: "#ffffff" },
  },
};

export function resolveTokens(presetName: ColorPresetName = "cobalt"): Tokens {
  const preset = COLOR_PRESETS[presetName] ?? COLOR_PRESETS.cobalt;
  return {
    ...tokens,
    colors: {
      light: { ...tokens.colors.light, ...preset.light },
      dark: { ...tokens.colors.dark, ...preset.dark },
    },
    og: preset.og,
  };
}

function vars(entries: Record<string, string>): string {
  return Object.entries(entries)
    .map(([k, v]) => `  --${k}: ${v};`)
    .join("\n");
}

export function tokensToCss(presetName: ColorPresetName = "cobalt"): string {
  const resolved = resolveTokens(presetName);
  const shared = {
    radius: resolved.radius,
    "wt-spacing": resolved.spacing.unit,
    "wt-section": resolved.spacing.section,
    "wt-section-sm": resolved.spacing.sectionSm,
    "wt-container": resolved.spacing.container,
    "wt-gutter": resolved.spacing.gutter,
    "wt-header": resolved.spacing.header,
    "wt-duration-fast": resolved.motion.durationFast,
    "wt-duration-base": resolved.motion.durationBase,
    "wt-easing": resolved.motion.easing,
  };

  const lightShadows = {
    "wt-shadow-sm": resolved.shadow.light.sm,
    "wt-shadow-md": resolved.shadow.light.md,
    "wt-shadow-lg": resolved.shadow.light.lg,
  };

  const darkShadows = {
    "wt-shadow-sm": resolved.shadow.dark.sm,
    "wt-shadow-md": resolved.shadow.dark.md,
    "wt-shadow-lg": resolved.shadow.dark.lg,
  };

  return `:root {\n${vars({ ...resolved.colors.light, ...shared, ...lightShadows })}\n}\n.dark {\n${vars({ ...resolved.colors.dark, ...darkShadows })}\n}`;
}
