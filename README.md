# wt-listings-simple

Web Tattva foundation template for the **Listings & Directory** family in the **Simple Clean** style (demo: **Used car dealers** — *Sahyadri Pre-Owned Motors*, Pune, INR pricing).

## Key Features

- **Fastest Simple Clean Kit**: Clean white layout, single accent colour (`cobalt` / `emerald` / `terracotta` presets), Tailwind CSS + CSS transitions only, zero heavy animation libraries.
- **Dense, Fast Grid & URL-Synced Filters**: Instant client filtering by keyword, hub/area, body type, fuel/purpose, budget, and saved shortlist, with `grid` / `list` / `map` view toggle synced to URL query parameters.
- **Full Listings & Directory Pages**:
  - `/` — Hero with search bar, quick hub chips, trust badges, featured listings, Pune hubs, stats, buyer reviews, advisors, FAQs, CTA
  - `/listings/` — Full filterable inventory (`grid`, `list`, `map`) + compare bar
  - `/listings/[slug]/` — Gallery lightbox, specifications table, highlights, interactive INR **EMI calculator** (or day-wise tour itinerary), lightweight SVG hub map, enquiry form, advisor card, similar listings
  - `/compare/` — Side-by-side comparison for up to 3 shortlisted items
  - `/agents/` — Yard specialists & advisors directory
  - `/about/` — Dealership story & inspection standards
  - `/contact/` — Enquiry form, showroom details, and map
  - `/legal/[slug]/` — Privacy Policy & Terms of Use

## Verification & Lighthouse (Mobile)

Measured on static export (`serve out -p 4131`, 3 runs, median):
- **Performance:** 89 (Runs: 92, 89, 85)
- **Accessibility:** 97
- **Best Practices:** 100
- **SEO:** 100

## Screenshots

### Desktop (`1440x900`)
![Desktop home](docs/screenshots/desktop.png)

### Mobile (`360x800`)
![Mobile home](docs/screenshots/mobile.png)

### Filtered Inventory (`/listings/?category=SUV`)
![Listings filter interaction](docs/screenshots/interaction.png)

## Commands

```bash
pnpm validate   # Validate content/*.json and data/*.json against zod schemas
pnpm lint       # Run ESLint
pnpm typecheck  # Run Next typegen + TypeScript strict check
pnpm build      # Validate + static export to out/
pnpm preview    # Serve out/ locally
```
