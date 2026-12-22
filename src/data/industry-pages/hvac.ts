import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "HVAC", "trade": "HVAC", "audience": "HVAC Contractors", "peers": "HVAC contractors", "slug": "hvac"};

/** Hero photo: Pexels https://www.pexels.com/photo/32497161/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your HVAC Business",
  metaDescription: "Ads that win repair and replacement calls, every call answered 24/7 and a CRM that sells and renews maintenance agreements. Built for HVAC contractors.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/hvac-house-siding-blurred-hero-background.webp",
    cutout: { src: "/images/services/hvac-technician-inspecting-outdoor-ac-condenser-cutout.webp", width: 1600, height: 771, alt: "HVAC technician inspecting an outdoor air conditioning condenser with a flashlight" },
  },
  intro: {
    heading: "Every heat wave is a test.",
    paragraphs: [
      "HVAC demand comes in waves. The first hot week of summer and the first cold snap of winter flood the phones. Then it slows down, and the techs who were booked solid are suddenly waiting on the next call.",
      "The companies that grow plan around that. They answer every call during the rush instead of letting half of them roll to voicemail. They sell maintenance agreements at every install and repair, so the slow months are full of tune-ups. And they follow up on every replacement estimate, because those are the jobs that make the year.",
      "We build the system for it: Local Services Ads and Google Ads for repair, replacement and maintenance, every call answered 24/7 and booked onto your schedule, a website that turns visitors into service calls, and a CRM that sells and renews maintenance agreements and follows up on every estimate.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up built around your busy seasons.",
    google: "Win AC repair, furnace repair and replacement searches with Google and Local Services Ads.",
    meta: "Promote tune-ups and maintenance plans to homeowners before each season.",
    seo: "Show up in Google Maps and AI answers when homeowners need heating or cooling help.",
    websites: "Turn visitors into service calls, estimates and maintenance plan sign-ups.",
    crm: "Track calls, estimates, installs and maintenance agreements in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more HVAC leads?", answer: "Be the first company homeowners find and the first one that answers. We run Local Services Ads and Google Ads for repair and replacement searches, keep your Google profile full of reviews, answer every call 24/7, and follow up on every estimate. Past customers get seasonal reminders so they call you first." },
      { question: "How do I sell more HVAC maintenance agreements?", answer: "Offer the agreement at every install and every repair, while the customer is thinking about their system. Then make renewals automatic. Maintenance agreements fill your slow months with tune-ups, keep customers loyal and put you first in line when it’s time to replace the system." },
      { question: "Do Google Ads work for HVAC companies?", answer: "Yes, when they target buying searches like “AC repair near me” or “furnace replacement” plus your city, and when every call is answered. We split repair, replacement and maintenance into separate campaigns, track each to booked jobs and shift budget with the weather." },
      { question: "How do HVAC companies handle call spikes in summer and winter?", answer: "With a system that answers every call, even when every tech is out. A 24/7 call answering agent books the job, checks the service area and flags emergencies. During the rush, that’s the difference between a full board and a pile of voicemails your competitors are happy to return." },
      { question: "How do I get more HVAC replacement jobs?", answer: "Replacements come from trust and follow-up. Older systems you’ve already serviced are your best leads, so track them in the CRM. Then follow up on every replacement estimate, because homeowners take time to decide on a big purchase and often go with whoever stays in touch." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
