# wt-listings-simple: Listings & Directory, "Simple Clean"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the **Listings & Directory** family in the **Simple Clean** style: clean white layout, one accent colour, clear type, Tailwind + CSS transitions only, zero heavy animation/map JS overhead.

Signature moment: **Dense, fast grid with strong URL-synced filters** (`ListingsExplorer` + `HeroSearchBar`); works smoothly on budget phones.

The demo is a fictional Pune used car dealership (**Sahyadri Pre-Owned Motors**, Pune, Maharashtra, INR prices). Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, and theme tokens.

Frontend only. Forms are UI-only with mock responses (see `src/lib/forms.ts`).

## Niches this template suits

Any directory, inventory, or location-based listings business where visitors filter by area, category, fuel/purpose, or budget (19 categories):

- **Automotive:** Used car dealers, car dealerships, two-wheeler dealerships, agricultural equipment dealers.
- **Real Estate & Property:** Real estate agents, property consultants, builders and developers, commercial property dealers.
- **Travel & Tours:** Travel agencies, tour operators, international/domestic tour planners, adventure tourism, trekking organisers, pilgrimage tour operators, destination management companies, local sightseeing operators. (Set `type: "tour"` and populate `itinerary` in `data/listings.json` to render the day-wise itinerary instead of the EMI calculator.)
- **Other Directories:** Recruitment agencies (`type: "job"`), dog breeders / pet directories.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · next/font · zod 4 (loaded lazily on forms via `src/lib/lazy-resolver.ts`) · react-hook-form · pnpm. **No JS animation library** (`Reveal` uses CSS scroll-driven animation; mobile drawer uses native HTML Popover API; FAQs use native `<details>`).

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from `content/site.json`, `content/legal.json`, or `data/*.json`.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files directly. `data.ts` is server-only.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts` and cross-file validation in `scripts/validate-content.ts`. `pnpm validate` must pass.
4. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes. Dynamic routes (`/listings/[slug]`, `/legal/[slug]`) use `generateStaticParams` and `dynamicParams = false`.
5. **Heavy effects through `<HeavyEffect>`.** External Google Maps embeds (`ListingMapBlock`) render the lightweight SVG `MapPoster` first and only load the iframe when the visitor clicks to activate it (and stay on the static poster when `features.lite`, `prefers-reduced-motion`, or `saveData` is active).
6. **Honest content.** Sample testimonials, stats, and advisors carry `"sample": true` and show a visible "Sample" badge.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` -> `theme.colorPreset`:
  - `"cobalt"` (default): crisp automotive / directory navy-blue.
  - `"emerald"`: deep forest green — real estate, eco-tours, agri equipment.
  - `"terracotta"`: warm rust-ochre — heritage tours, two-wheelers, boutique builders.
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts` and `COLOR_PRESET_NAMES` in `src/theme/presets.ts`.
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/modern` (default): Plus Jakarta Sans headings + Inter body.
  - `./font-pairings/classic`: Source Serif 4 headings + Source Sans 3 body.

## Sections

Every section is a component in `src/components/sections/` accepting `SectionBaseProps` (`id`, `tone?: "default" | "surface"`). Each page lists its sections in `content/site.json` -> `pages.<page>.sections`; `SectionList` (`src/components/sections/registry.tsx`) renders them in order and alternates backgrounds.

### Shared sections (allowed on every page)

| Key | Component | Props (besides `id`, `tone`) | Data source |
| --- | --- | --- | --- |
| `trustBadges` | `TrustBadgesSection` | `copy`, `badges` | `data/trust-badges.json` |
| `featuredListings` | `FeaturedListingsSection` | `copy`, `listings`, `ui`, `viewDetailsLabel`, `viewAll?`, `businessName` | `data/listings.json` |
| `areas` | `AreasSection` | `copy`, `areas`, `listingCounts`, `countSuffix` | `data/areas.json` |
| `mapExplorer` | `MapExplorerSection` | `copy`, `listings`, `ui`, `mapCopy`, `viewAllLabel`, `viewDetailsLabel`, `businessName` | `data/listings.json`, `site.json` |
| `stats` | `StatsSection` | `copy`, `stats`, `sampleLabel` | `data/stats.json` |
| `reviews` | `ReviewsSection` | `copy`, `reviews`, `areaNames`, `sampleLabel` | `data/testimonials.json` |
| `agents` | `AgentsSection` | `copy`, `agents`, `areaNames`, `agentsUi`, `sampleLabel` | `data/team.json` |
| `faq` | `FaqSection` | `copy`, `faqs` | `data/faqs.json` |
| `cta` | `CtaSection` | `copy`, `externalLabel` | `site.json` -> `blocks.cta` |

### Page-only sections

| Page | Key | Component | Props |
| --- | --- | --- | --- |
| `home` | `hero` | `HeroSearchSection` | `hero`, `areas`, `purposes`, `searchCopy`, `budgetRanges`, `externalLabel` |
| `listings` | `listingsExplorer` | `ListingsExplorer` | `listings`, `areas`, `ui`, `businessName` |
| `compare` | `compareBoard` | `CompareBoard` | `listings`, `ui` |
| `agents` | `agentsDirectory` | `AgentsSection` | `copy`, `agents`, `areaNames`, `agentsUi`, `sampleLabel` |
| `about` | `story`, `values` | `StorySection`, `ValuesSection` | `story` / `values` |
| `contact` | `contactMain`, `map` | `ContactForm` + details, `ListingMapBlock` | `site`, `listings`, `areas` |

### Family UI blocks (`src/components/features/`)

- `HeroSearchBar`: keyword, area, fuel/purpose, and budget search form + quick neighbourhood chips.
- `ListingsExplorer`: URL-synced filters (`q`, `area`, `purpose`, `category`, `budget`, `saved`, `sort`, `view=grid|list|map`) with instant grid, list, and SVG pin map views.
- `ListingCard` + `ListingCardActions` / `ListingDetailActions`: badges (`featured`, `new`, `available`, `sold`), `localStorage` save & compare, WhatsApp share.
- `MapPoster` + `ListingMapBlock`: lightweight SVG pin locator map projected from lat/lng with optional click-to-load Google Maps embed via `HeavyEffect`.
- `ListingGallery`: photo gallery with accessible keyboard/click lightbox.
- `EmiCalculator`: interactive INR EMI calculator for `property` / `vehicle` listings.
- `CompareBoard`: side-by-side comparison table for up to 3 listings.

## JSON files to edit when adapting to a new niche

| File | What to change |
| --- | --- |
| `content/site.json` | `business` (name, category, description), `contact`, `nav`, `footer`, `seo`, `theme.colorPreset`, `features`, `blocks`, `pages` (copy + section order), `ui` (search, filters, listing, emi, compare, map, form labels) |
| `content/legal.json` | Legal templates (`{{business.name}}` etc.); enable/disable in `site.json` -> `compliance.legalPages` |
| `data/listings.json` | Listings: `slug`, `title`, `type` (`property`/`vehicle`/`tour`/`job`), `purpose`, `category`, `status`, `price`, `priceLabel`, `areaSlug`, `geo`, `agentSlug`, `images`, `specs`, `highlights`, `emiEligible`, `itinerary` (for tours) |
| `data/areas.json` | Neighbourhoods / hubs / service zones (`slug`, `name`, `zone`, `geo`, `avgPriceLabel`, `branchAddress`) |
| `data/team.json` | Advisors / agents (`slug`, `name`, `role`, `areas`, `specialties`, `licenseId`, `photo`) |
| `data/trust-badges.json` | Trust badges row (`icon`, `title`, `text`) |
| `data/stats.json` | Track record numbers band |
| `data/testimonials.json` | Client reviews (`sample: true` until verified) |
| `data/faqs.json` | Frequently asked questions |
| `public/images/` | Local WebP images (see `images.md` and `docs/CREDITS.md`) |
