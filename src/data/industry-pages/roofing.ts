import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Roofing", "trade": "roofing", "audience": "Roofers", "peers": "roofers", "slug": "roofing"};

/** Hero photo: Pexels https://www.pexels.com/photo/33404248/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Roofing Business",
  metaDescription: "Ads that bring in inspections and replacements, every call answered after a storm and a CRM that follows up on every estimate. Built for roofing companies.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/roofing-shingles-sky-blurred-hero-background.webp",
    cutout: { src: "/images/services/roofing-roofer-nail-gun-asphalt-shingles-cutout.webp", width: 1141, height: 1356, alt: "Roofer driving nails into asphalt shingles with a nail gun on a residential roof" },
  },
  intro: {
    heading: "Roofing is won on speed.",
    paragraphs: [
      "When a storm rolls through, homeowners start searching for roofers the same day. They call a few, book whoever answers and shows up first, and trust that company with one of the biggest repairs their house will ever need.",
      "Outside of storm season, the work is slower and more competitive. Retail replacements take weeks to close. Estimates sit without a follow-up. And the roofer with the most recent reviews and the best-looking website wins jobs that a better roofer lost.",
      "We build the system for both: Google Ads and Local Services Ads for roof repair, inspections and replacement, storm campaigns ready to turn on when weather hits, every call answered and booked, a website that builds trust, and a CRM that follows up on every estimate and asks every customer for a review.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up, ready for storm season.",
    google: "Win roof repair, inspection and replacement searches with Google and Local Services Ads.",
    meta: "Reach homeowners in storm-hit neighborhoods and around your active jobs.",
    seo: "Show up in Google Maps and AI answers when homeowners search for a roofer.",
    websites: "Build trust fast and turn visitors into booked inspections.",
    crm: "Track inspections, estimates, insurance claims and jobs in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more roofing leads?", answer: "Be visible and fast. We run Google Ads and Local Services Ads for repair, inspection and replacement searches, keep your Google profile full of recent reviews and project photos, answer every call, and follow up on every estimate until it’s signed or closed." },
      { question: "How should a roofing company market after a storm?", answer: "Have it ready before the storm. Build storm campaigns, landing pages and follow-up messages in advance, then turn them on in affected areas as soon as weather hits. Answer every call and text immediately, because homeowners book the first roofer who responds and shows up." },
      { question: "Do Google Ads work for roofers?", answer: "Yes, when they target buying searches like “roof replacement,” “roof repair near me” and “roof inspection” in your service area. We track every call and form to a booked inspection, keep budget off research searches and scale up quickly when storms create demand." },
      { question: "How do I close more roofing estimates?", answer: "Follow up. Roof replacements are big decisions, and homeowners often collect several bids. A CRM sends follow-ups, answers common questions about materials and timing, and keeps your estimate in front of them until they decide, instead of letting it go cold after one visit." },
      { question: "How important are reviews for a roofing company?", answer: "Very. Homeowners are trusting you with their house, and most check reviews before they call. Ask every customer for a review right after the job with a direct link to your Google profile. Recent, steady reviews help you rank in Google Maps and win the comparison." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
