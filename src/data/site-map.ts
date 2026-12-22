/**
 * Keyword-mapped site structure: accelerator, technology and industry pages.
 * `live: false` = placeholder page: noindex and left out of the sitemap until it has real content.
 * Flip a page to `live: true` once it is written.
 */

export type PageEntry = {
  slug: string;
  /** Visible H1 / nav label */
  name: string;
  /** Primary keyword the page targets (drives the <title>) */
  keyword: string;
  live: boolean;
};

export const ACCELERATOR: PageEntry = {
  slug: 'accelerator',
  name: 'The Service Business Accelerator',
  keyword: 'Service Business Accelerator',
  live: false,
};

export const TECHNOLOGY_INDEX: PageEntry = {
  slug: 'technology',
  name: 'Technology',
  keyword: 'Technology for Service Businesses',
  live: false,
};

export const TECHNOLOGY: PageEntry[] = [
  { slug: 'automation', name: 'Automation', keyword: 'Service Business Automation', live: false },
  { slug: 'crm', name: 'CRM', keyword: 'CRM for Service Businesses', live: false },
  { slug: 'websites', name: 'Websites', keyword: 'Service Business Websites', live: false },
];

/** Industry hub: H1 and <title> are the industry name; keyword pages live under it as INDUSTRY_SERVICES. */
export type Industry = Omit<PageEntry, 'keyword'> & {
  /** Keyword stem used for the industry's service pages, e.g. "Car Detailing" */
  stem: string;
};

export const INDUSTRIES_INDEX: PageEntry = {
  slug: 'industries',
  name: 'Industries',
  keyword: 'Marketing for Local Service Businesses',
  live: false,
};

export const INDUSTRIES: Industry[] = [
  { slug: 'car-detailing', name: 'Car Detailing', stem: 'Car Detailing', live: false },
  { slug: 'ceramic-coating', name: 'Ceramic Coating', stem: 'Ceramic Coating', live: false },
  { slug: 'ppf', name: 'Paint Protection Film', stem: 'PPF', live: false },
  { slug: 'window-tint', name: 'Window Tint', stem: 'Window Tint', live: false },
  { slug: 'pressure-washing', name: 'Pressure Washing', stem: 'Pressure Washing', live: false },
  { slug: 'window-cleaning', name: 'Window Cleaning', stem: 'Window Cleaning', live: false },
  { slug: 'residential-cleaning', name: 'Residential Cleaning', stem: 'Residential Cleaning', live: false },
  { slug: 'landscaping', name: 'Landscaping', stem: 'Landscaping', live: false },
  { slug: 'plumbing', name: 'Plumbing', stem: 'Plumbing', live: false },
  { slug: 'hvac', name: 'HVAC', stem: 'HVAC', live: false },
  { slug: 'roofing', name: 'Roofing', stem: 'Roofing', live: false },
  { slug: 'pest-control', name: 'Pest Control', stem: 'Pest Control', live: false },
  { slug: 'garage-door-repair', name: 'Garage Door Repair', stem: 'Garage Door Repair', live: false },
  { slug: 'appliance-repair', name: 'Appliance Repair', stem: 'Appliance Repair', live: false },
  { slug: 'fencing', name: 'Fencing', stem: 'Fencing', live: false },
  { slug: 'painting', name: 'Painting', stem: 'Painting', live: false },
];

/** Service pages that exist under every industry: /industries/<industry>/<service> */
export const INDUSTRY_SERVICES = [
  { slug: 'marketing', name: 'Marketing', keyword: (stem: string) => `${stem} Marketing` },
  { slug: 'google-ads', name: 'Google Ads', keyword: (stem: string) => `${stem} Google Ads` },
  { slug: 'meta-ads', name: 'Meta Ads', keyword: (stem: string) => `${stem} Meta Ads` },
  { slug: 'seo', name: 'SEO', keyword: (stem: string) => `${stem} SEO` },
  { slug: 'websites', name: 'Website Design', keyword: (stem: string) => `${stem} Website Design` },
  { slug: 'crm', name: 'CRM', keyword: (stem: string) => `${stem} CRM` },
] as const;

/** Per-page overrides: set `true` when an individual industry service page goes live. Key: "<industry>/<service>" */
export const LIVE_INDUSTRY_SERVICE_PAGES: Record<string, boolean> = {};

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
export const getIndustryService = (slug: string) => INDUSTRY_SERVICES.find((s) => s.slug === slug);
export const getTechnology = (slug: string) => TECHNOLOGY.find((t) => t.slug === slug);

/** Robots value for a page: placeholders stay out of the index but keep links followable. */
export const robotsFor = (live: boolean) => (live ? undefined : { index: false, follow: true });
