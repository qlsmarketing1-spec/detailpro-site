import type { Faq } from '@/data/faqs';
import type { IndustryPageContent } from './types';

/** The words an industry page is built from. */
export type Nouns = {
  slug: string;
  /** Keyword stem, title case: "Plumbing", "HVAC" */
  stem: string;
  /** Lower-case trade for running copy: "a bigger <trade> business" */
  trade: string;
  /** Plural owners, title case, for capability titles: "Google Ads for Plumbers" */
  audience: string;
  /** Plural owners in running copy: "plumbers" */
  peers: string;
};

/** Every industry shares the hero line so the template reads as one brand; only the trade changes. */
export const heroCopy = (n: Nouns) => ({
  h1: `Build a bigger ${n.trade} business. Not a busier job.`,
  sub: `We build your customer acquisition, technology and automated business infrastructure so you can focus on scaling your ${n.trade} company.`,
});

/** Approved claim (Copywriting Bible, Founder story), worded as approved. */
export const founderParagraph = (n: Nouns) =>
  `Our founder built one of the largest detailing companies in Minneapolis within a year by bringing modern systems to an old-fashioned industry. We build that same system around how ${n.peers} actually work.`;

type CapabilityBodies = { marketing: string; google: string; meta: string; seo: string; websites: string; crm: string };

/** The capability index: six industry service pages, then the two shared technology pages. */
export const capabilities = (n: Nouns, body: CapabilityBodies): IndustryPageContent['capabilities'] => ({
  heading: `Everything you need to grow your ${n.trade} company.`,
  items: [
    { icon: 'target', title: `${n.stem} Marketing`, body: body.marketing, href: `/industries/${n.slug}/marketing` },
    { icon: 'click', title: `Google Ads for ${n.audience}`, body: body.google, href: `/industries/${n.slug}/google-ads` },
    { icon: 'megaphone', title: `Meta Ads for ${n.audience}`, body: body.meta, href: `/industries/${n.slug}/meta-ads` },
    { icon: 'pin', title: `${n.stem} SEO`, body: body.seo, href: `/industries/${n.slug}/seo` },
    { icon: 'globe', title: `${n.stem} Websites`, body: body.websites, href: `/industries/${n.slug}/websites` },
    { icon: 'users', title: `${n.stem} CRM`, body: body.crm, href: `/industries/${n.slug}/crm` },
    { icon: 'workflow', title: 'Business Automation', body: 'Automate follow-ups, reminders and review requests.', href: '/technology/automation' },
    { icon: 'chart', title: 'Business Intelligence', body: 'Understand which activities actually generate revenue.', href: '/technology' },
  ],
});

/** The two objections every industry raises (Copywriting Bible objection bank and selectivity). */
export const sharedFaqs = (n: Nouns): Faq[] => [
  {
    question: `Will you work with other ${n.peers} in my area?`,
    answer: 'No. We only take one partner per trade in each market, so we’re never building the same system for a competitor down the street.',
  },
  {
    question: `Do you take equity in my ${n.trade} company?`,
    answer: 'No. You keep 100% of your business, your brand and every decision. We take no equity, ever. We get paid when you get paid.',
  },
];

export const faqHeading = (n: Nouns) => `Questions ${n.peers} ask before they apply.`;
export const closeHeading = (n: Nouns) => `Build a bigger ${n.trade} business.`;
