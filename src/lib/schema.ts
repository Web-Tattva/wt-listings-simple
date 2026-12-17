/**
 * zod schemas for every content file (content/*.json, data/*.json).
 *
 * - Objects are strict: an unknown or misspelled key is an error, not silently ignored.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

export {
  contactFormSchema,
  FORM_ERROR_KEYS,
  type ContactFormInput,
  type ContactFormValues,
  type FormErrorCode,
  type FormKind,
  type SubmitFormResult,
} from "./form-schemas";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export type Day = (typeof DAYS)[number];
export const daySchema = z.enum(DAYS);

export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const LISTING_TYPES = ["property", "vehicle", "tour", "job"] as const;
export type ListingType = (typeof LISTING_TYPES)[number];

export const LISTING_STATUSES = ["featured", "new", "available", "sold"] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  title: text,
  subtitle: text.optional(),
});

const geoSchema = z.strictObject({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

/* -------------------------------------------------------------------------- */
/* Section keys                                                               */
/* -------------------------------------------------------------------------- */

export const SHARED_SECTION_KEYS = [
  "trustBadges",
  "featuredListings",
  "areas",
  "mapExplorer",
  "stats",
  "reviews",
  "agents",
  "faq",
  "cta",
] as const;

export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];

export const PAGE_SECTION_KEYS = {
  home: ["hero", ...SHARED_SECTION_KEYS] as const,
  listings: ["listingsExplorer", ...SHARED_SECTION_KEYS] as const,
  compare: ["compareBoard", ...SHARED_SECTION_KEYS] as const,
  agents: ["agentsDirectory", ...SHARED_SECTION_KEYS] as const,
  about: ["story", "values", ...SHARED_SECTION_KEYS] as const,
  contact: ["contactMain", "map", ...SHARED_SECTION_KEYS] as const,
} as const;

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(),
  city: text,
  region: text,
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const budgetRangeSchema = z.strictObject({
  id: text,
  label: text,
  min: z.number().nonnegative(),
  max: z.number().positive().nullable(),
});

const sortOptionSchema = z.strictObject({
  id: z.enum(["featured", "price-asc", "price-desc", "newest"]),
  label: text,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  viewDetails: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  footerHeadingPrefix: text,
  notFound: z.strictObject({
    title: text,
    description: text,
    backHome: text,
  }),
  cookie: z.strictObject({
    message: text,
    accept: text,
    decline: text,
    policyLink: text,
  }),
  search: z.strictObject({
    keywordLabel: text,
    keywordPlaceholder: text,
    areaLabel: text,
    allAreas: text,
    purposeLabel: text,
    allPurposes: text,
    budgetLabel: text,
    allBudgets: text,
    submitLabel: text,
    quickAreasLabel: text,
  }),
  filters: z.strictObject({
    filtersHeading: text,
    clearAll: text,
    resultsCount: text,
    noResultsTitle: text,
    noResultsBody: text,
    categoryLabel: text,
    allCategories: text,
    typeLabel: text,
    allTypes: text,
    savedOnlyLabel: text,
    sortLabel: text,
    sortOptions: z.array(sortOptionSchema).min(1),
    viewGrid: text,
    viewList: text,
    viewMap: text,
    budgetRanges: z.array(budgetRangeSchema).min(1),
  }),
  listing: z.strictObject({
    badges: z.strictObject({
      featured: text,
      new: text,
      available: text,
      sold: text,
    }),
    saveLabel: text,
    savedLabel: text,
    compareLabel: text,
    comparedLabel: text,
    compareMaxNote: text,
    compareBarPrompt: text,
    compareBarAction: text,
    shareWhatsApp: text,
    shareMessageTemplate: text,
    whatsappEnquiryTemplate: text,
    specsHeading: text,
    highlightsHeading: text,
    itineraryHeading: text,
    mapHeading: text,
    agentHeading: text,
    similarHeading: text,
    galleryCounter: text,
    lightboxOpen: text,
    lightboxPrev: text,
    lightboxNext: text,
    dayLabel: text,
  }),
  emi: z.strictObject({
    heading: text,
    subtitle: text,
    priceLabel: text,
    downPaymentLabel: text,
    rateLabel: text,
    tenureLabel: text,
    yearsUnit: text,
    monthlyEmiLabel: text,
    loanAmountLabel: text,
    totalInterestLabel: text,
    disclaimer: text,
  }),
  compare: z.strictObject({
    emptyTitle: text,
    emptyBody: text,
    browseLabel: text,
    removeLabel: text,
    clearAllLabel: text,
    addPrompt: text,
    specFieldLabel: text,
    priceFieldLabel: text,
    areaFieldLabel: text,
    purposeFieldLabel: text,
    statusFieldLabel: text,
    viewListingLabel: text,
    maxNote: text,
  }),
  agents: z.strictObject({
    areasLabel: text,
    specialtiesLabel: text,
    licenseLabel: text,
    callLabel: text,
    whatsappLabel: text,
    listingsLabel: text,
  }),
  map: z.strictObject({
    title: text,
    loadLabel: text,
    blockedLabel: text,
    openMapsLabel: text,
    selectedPinLabel: text,
    pinLegend: text,
    hubCountSuffix: text,
  }),
  form: z.strictObject({
    name: text,
    namePlaceholder: text,
    phone: text,
    phonePlaceholder: text,
    email: text,
    emailPlaceholder: text,
    listing: text,
    listingPlaceholder: text,
    visitType: text,
    visitTypeOptions: z.array(text).min(1),
    message: text,
    messagePlaceholder: text,
    consent: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successBody: text,
    referenceLabel: text,
    sendAnother: text,
    errorNetwork: text,
    errors: z.strictObject({
      required: text,
      tooShort: text,
      tooLong: text,
      invalidEmail: text,
      invalidPhone: text,
      consent: text,
    }),
  }),
});

export const siteSchema = z.strictObject({
  url: z.url(),
  locale: text,
  currency: z.string().length(3),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: href,
  }),
  business: z.strictObject({
    name: text,
    legalName: text,
    category: z.enum(BUSINESS_CATEGORIES),
    schemaType: z.union([text, z.array(text).min(1)]).optional(),
    tagline: text,
    description: text,
    priceRange: text.optional(),
    foundedYear: z.number().int().min(1800).max(2100).optional(),
    registrationNumber: text.optional(),
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    phone: text,
    whatsapp: text,
    email: z.email(),
    address: addressSchema,
    geo: geoSchema,
    hours: z.array(hoursSchema).min(1),
    hoursDisplay: text,
    mapEmbedUrl: z.union([z.literal(""), z.url()]),
    socials: z.partialRecord(z.enum(SOCIAL_PLATFORMS), z.url()),
  }),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    columns: z
      .array(
        z.strictObject({
          title: text,
          links: z.array(linkSchema).min(1),
        }),
      )
      .min(1),
    copyright: text,
  }),
  seo: z.strictObject({
    defaultTitle: text,
    titleTemplate: text,
    description: text.max(300),
    keywords: z.array(text).min(1),
    twitterHandle: text.optional(),
    noindex: z.boolean().optional(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    jurisdiction: text,
    grievanceOfficer: z
      .strictObject({
        name: text,
        email: z.email(),
      })
      .optional(),
    legalPages: z.object({
      privacy: z.boolean(),
      terms: z.boolean(),
    }),
  }),
  forms: z.strictObject({
    endpoint: z.union([z.literal(""), z.url()]),
  }),
  features: z.strictObject({
    themeToggle: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    smoothScroll: z.boolean(),
    lite: z.boolean(),
  }),
  theme: z.strictObject({
    colorPreset: z.enum(COLOR_PRESET_NAMES).default("cobalt"),
  }),
  blocks: z.strictObject({
    trustBadges: sectionCopySchema,
    featuredListings: sectionCopySchema,
    areas: sectionCopySchema,
    mapExplorer: sectionCopySchema,
    stats: sectionCopySchema,
    reviews: sectionCopySchema,
    agents: sectionCopySchema,
    faq: sectionCopySchema,
    cta: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text.optional(),
      primary: linkSchema,
      secondary: linkSchema.optional(),
    }),
  }),
  pages: z.strictObject({
    home: z.strictObject({
      seo: pageSeoSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.home)).min(1),
      hero: z.strictObject({
        eyebrow: text,
        title: text,
        subtitle: text,
        image: imageSchema,
        primaryCta: linkSchema,
        secondaryCta: linkSchema.optional(),
      }),
    }),
    listings: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.listings)).min(1),
    }),
    listingDetail: z.strictObject({
      titleTemplate: text,
      descriptionTemplate: text,
      enquiryTitle: text,
      enquirySubtitle: text,
    }),
    compare: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.compare)).min(1),
    }),
    agents: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.agents)).min(1),
    }),
    about: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.about)).min(1),
      story: z.strictObject({
        eyebrow: text.optional(),
        title: text,
        paragraphs: z.array(text).min(1),
        image: imageSchema,
      }),
      values: z.strictObject({
        copy: sectionCopySchema,
        items: z
          .array(
            z.strictObject({
              icon: iconName,
              title: text,
              text: text,
            }),
          )
          .min(1),
      }),
    }),
    contact: z.strictObject({
      seo: pageSeoSchema,
      header: pageHeaderSchema,
      sections: z.array(z.enum(PAGE_SECTION_KEYS.contact)).min(1),
      formTitle: text,
      formSubtitle: text,
      detailsTitle: text,
      hoursLabel: text,
      addressLabel: text,
      phoneLabel: text,
      emailLabel: text,
      socialsLabel: text,
    }),
  }),
  ui: uiSchema,
});

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

const legalPageSchema = z.strictObject({
  slug,
  title: text,
  description: text,
  updated: text,
  sections: z
    .array(
      z.strictObject({
        heading: text,
        paragraphs: z.array(text).min(1),
      }),
    )
    .min(1),
});

export const legalSchema = z.strictObject({
  privacy: legalPageSchema,
  terms: legalPageSchema,
});

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

const listingSpecSchema = z.strictObject({
  label: text,
  value: text,
});

const itineraryDaySchema = z.strictObject({
  day: z.number().int().positive(),
  title: text,
  description: text,
});

export const listingSchema = z.strictObject({
  slug,
  title: text,
  summary: text,
  description: text,
  type: z.enum(LISTING_TYPES),
  purpose: text,
  category: text,
  status: z.enum(LISTING_STATUSES),
  price: z.number().nonnegative(),
  priceLabel: text,
  areaSlug: slug,
  address: text,
  geo: geoSchema,
  agentSlug: slug,
  images: z.array(imageSchema).min(1),
  specs: z.array(listingSpecSchema).min(1),
  highlights: z.array(text).min(1),
  emiEligible: z.boolean().default(false),
  itinerary: z.array(itineraryDaySchema).optional(),
  sample: z.boolean().optional(),
});
export const listingsSchema = z.array(listingSchema).min(1);

export const areaSchema = z.strictObject({
  slug,
  name: text,
  zone: text,
  description: text,
  geo: geoSchema,
  avgPriceLabel: text,
  branchAddress: text,
  sample: z.boolean().optional(),
});
export const areasSchema = z.array(areaSchema).min(1);

export const teamMemberSchema = z.strictObject({
  slug,
  name: text,
  role: text,
  bio: text,
  areas: z.array(slug).min(1),
  specialties: z.array(text).min(1),
  licenseId: text,
  phone: text,
  whatsapp: text,
  photo: imageSchema,
  sample: z.boolean().optional(),
});
export const teamSchema = z.array(teamMemberSchema).min(1);

export const trustBadgeSchema = z.strictObject({
  icon: iconName,
  title: text,
  text: text,
});
export const trustBadgesSchema = z.array(trustBadgeSchema).min(1);

export const statSchema = z.strictObject({
  value: text,
  label: text,
  sample: z.boolean().optional(),
});
export const statsSchema = z.array(statSchema).min(1);

export const testimonialSchema = z.strictObject({
  name: text,
  areaSlug: slug,
  role: text,
  rating: z.number().int().min(1).max(5),
  text,
  sample: z.boolean().optional(),
});
export const testimonialsSchema = z.array(testimonialSchema).min(1);

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
});
export const faqsSchema = z.array(faqSchema).min(1);

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type Site = z.infer<typeof siteSchema>;
export type UiStrings = z.infer<typeof uiSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type LegalKey = keyof z.infer<typeof legalSchema>;
export type LegalPage = z.infer<typeof legalPageSchema> & { key: LegalKey };
export type Listing = z.infer<typeof listingSchema>;
export type Area = z.infer<typeof areaSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type TrustBadge = z.infer<typeof trustBadgeSchema>;
export type Stat = z.infer<typeof statSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;

/**
 * Trimmed listing card data passed to client interactive explorers/cards,
 * keeping full descriptions and itinerary arrays out of client bundles.
 */
export type ListingCardItem = Pick<
  Listing,
  | "slug"
  | "title"
  | "summary"
  | "type"
  | "purpose"
  | "category"
  | "status"
  | "price"
  | "priceLabel"
  | "areaSlug"
  | "address"
  | "geo"
  | "specs"
> & {
  image: ImageData;
  areaName: string;
};

/** Legacy alias for wt-base SEO helpers if needed */
export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
};
