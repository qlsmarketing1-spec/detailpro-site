/** Types and shared constants for the industry landing template. Content lives in one file per industry. */

import type { Faq } from '@/data/faqs';

export type CapabilityIcon = 'target' | 'click' | 'megaphone' | 'pin' | 'globe' | 'users' | 'workflow' | 'chart';

/** The layout's title template appends this to every metaTitle. */
export const TITLE_SUFFIX = ' | Service Foundry';
/** Google cuts titles off at about 60 characters and descriptions at about 160. */
export const MAX_TITLE = 60;
export const MAX_DESCRIPTION = 160;

export type IndustryPageContent = {
  /**
   * The hub targets the broad "grow a <industry> business" search. Keep "<stem> Marketing",
   * "<stem> SEO" etc. out of it: those keywords belong to the child service pages.
   * At most MAX_TITLE characters once TITLE_SUFFIX is added.
   */
  metaTitle: string;
  /** At most MAX_DESCRIPTION characters. */
  metaDescription: string;
  /** Last real content change, YYYY-MM-DD. Feeds the sitemap and the WebPage schema. */
  updated: string;
  hero: {
    h1: string;
    sub: string;
    /** Background plate: blurred, already darkened, no subject in it. */
    plate: string;
    /** Transparent cutout of the subject. No faces. */
    cutout: { src: string; width: number; height: number; alt: string };
  };
  /** Body copy under the hero: the page's main keyword text. 150 to 300 words, written for this industry. */
  intro: { heading: string; paragraphs: string[] };
  /** Omit until the industry has real numbers. Never invent these. */
  proof?: {
    heading: string;
    jobsBooked: number;
    jobsLabel: string;
    companies: number;
    companiesLabel: string;
  };
  /** Past clients in this industry. Photos about 4:5 without the logo already in frame; logos transparent, trimmed to the artwork, and readable on midnight. */
  pastClients?: {
    heading: string;
    companies: {
      name: string;
      /** Portrait work photo, about 4:5. */
      photo: Img & { alt: string };
      logo: Img;
    }[];
  };
  capabilities: {
    heading: string;
    items: { icon: CapabilityIcon; title: string; body: string; href: string }[];
  };
  process?: ProcessContent;
  /** 5 to 8 questions owners in this industry actually search. Rendered on the page and as FAQPage schema. */
  faq: { heading: string; items: Faq[] };
  close: { heading: string };
};

type Img = { src: string; width: number; height: number };

export type ProcessContent = {
  heading: string;
  steps: { title: string; body: string }[];
};

export const DEFAULT_PROCESS: ProcessContent = {
  heading: 'From operator to business owner.',
  steps: [
    { title: 'Apply', body: 'We evaluate your business, goals and growth potential.' },
    { title: 'Engineer', body: 'We build and implement your growth infrastructure.' },
    { title: 'Launch', body: 'We activate your marketing and automated systems.' },
    { title: 'Optimize', body: 'We continuously improve performance using your business data.' },
  ],
};

/** Apply books a call (Calendly popup); the quiz is the lighter step for visitors still deciding. */
export const CTAS = {
  apply: { label: 'Apply to the Accelerator' },
  quiz: { label: 'Take the quiz', href: '/apply' },
};

