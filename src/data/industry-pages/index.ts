/**
 * Content for the industry landing template (/industries/<slug>): one file per industry.
 * An industry without an entry keeps the placeholder page. Shared copy lives in helpers.ts.
 */
import { MAX_DESCRIPTION, MAX_TITLE, TITLE_SUFFIX, type IndustryPageContent } from './types';
import carDetailing from './car-detailing';
import ceramicCoating from './ceramic-coating';
import ppf from './ppf';
import windowTint from './window-tint';
import pressureWashing from './pressure-washing';
import windowCleaning from './window-cleaning';
import residentialCleaning from './residential-cleaning';
import landscaping from './landscaping';
import plumbing from './plumbing';
import hvac from './hvac';
import roofing from './roofing';
import pestControl from './pest-control';
import garageDoorRepair from './garage-door-repair';
import applianceRepair from './appliance-repair';
import fencing from './fencing';
import painting from './painting';

export * from './types';

export const INDUSTRY_PAGES: Record<string, IndustryPageContent> = {
  "car-detailing": carDetailing,
  "ceramic-coating": ceramicCoating,
  "ppf": ppf,
  "window-tint": windowTint,
  "pressure-washing": pressureWashing,
  "window-cleaning": windowCleaning,
  "residential-cleaning": residentialCleaning,
  "landscaping": landscaping,
  "plumbing": plumbing,
  "hvac": hvac,
  "roofing": roofing,
  "pest-control": pestControl,
  "garage-door-repair": garageDoorRepair,
  "appliance-repair": applianceRepair,
  "fencing": fencing,
  "painting": painting,
};

export const getIndustryPage = (slug: string): IndustryPageContent | undefined => INDUSTRY_PAGES[slug];

// Build-time guard: an over-long title or description fails the build instead of getting cut off in search results.
for (const [slug, page] of Object.entries(INDUSTRY_PAGES)) {
  const title = page.metaTitle + TITLE_SUFFIX;
  if (title.length > MAX_TITLE) {
    throw new Error(`industry-pages "${slug}": title is ${title.length} chars with the suffix, max ${MAX_TITLE}: "${title}"`);
  }
  if (page.metaDescription.length > MAX_DESCRIPTION) {
    throw new Error(`industry-pages "${slug}": metaDescription is ${page.metaDescription.length} chars, max ${MAX_DESCRIPTION}`);
  }
}
