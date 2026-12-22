import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Window Cleaning", "trade": "window cleaning", "audience": "Window Cleaners", "peers": "window cleaners", "slug": "window-cleaning"};

/** Hero photo: Pexels https://www.pexels.com/photo/18885426/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Window Cleaning Business",
  metaDescription: "Ads that bring in homeowners and storefronts, a website that books, every call answered and a CRM that keeps every customer on a recurring schedule.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/window-cleaning-glass-door-blurred-hero-background.webp",
    cutout: { src: "/images/services/window-cleaning-technician-squeegee-glass-door-cutout.webp", width: 1021, height: 1400, alt: "Window cleaner working a squeegee and scrubber across a soapy glass patio door" },
  },
  intro: {
    heading: "The money is in the route, not the job.",
    paragraphs: [
      "A single window cleaning job pays for the day. A route of homes and storefronts on a recurring schedule pays for the business. The problem is that most window cleaners spend their time chasing one-off jobs and never build the route.",
      "Homeowners call when the windows look bad, then forget about you for a year. Storefronts want someone reliable every few weeks but never hear from you again after the first clean. And most quotes go out without a follow-up, so the customer books whoever calls back first.",
      "We build the system that turns jobs into a route: Google and Meta ads for residential and commercial window cleaning, a website that books, every call answered, and a CRM that puts every customer on a recurring schedule and sends the reminders. Add-ons like gutters, screens and pressure washing get offered at the right time.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up that builds a recurring route.",
    google: "Reach homeowners and businesses searching for window cleaning near them.",
    meta: "Show your work to homeowners in the neighborhoods you already serve.",
    seo: "Show up in Google Maps and AI answers when people search for a window cleaner.",
    websites: "Turn visitors into booked cleans and recurring service sign-ups.",
    crm: "Keep every home and storefront on a schedule, with reminders sent automatically.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more window cleaning customers?", answer: "Show up where people search, answer fast, and keep everyone you clean for. We run Google and Meta ads for residential and storefront window cleaning, build up your Google reviews, answer every call, and put every customer on a recurring schedule so your route grows instead of resetting every season." },
      { question: "Should a window cleaning business focus on residential or commercial?", answer: "Most grow fastest with both, marketed separately. Homeowners book bigger jobs a few times a year. Storefronts and offices book smaller jobs every few weeks. Separate ads, pages and follow-up let each side grow without crowding out the other." },
      { question: "How do I get recurring window cleaning clients?", answer: "Offer the schedule at the end of every job, while the customer is happy. Then make it automatic: a CRM books the next visit, sends a reminder before you arrive and handles rebooking if they need to move it. Recurring clients turn a busy week into a dependable route." },
      { question: "Do Google Ads work for window cleaners?", answer: "They do for buying searches like “window cleaning near me” or “commercial window cleaning” plus your city. We target the neighborhoods and business districts you want to grow in, track every call and form to a booked job, and adjust spend to match your route." },
      { question: "How do I get more storefront window cleaning accounts?", answer: "Storefront work is won with presence and reliability. Walk your target streets, leave a quote and follow up. Back it up online with a Google profile, reviews and a page for commercial service. A CRM keeps the follow-up going so no shop owner falls through the cracks." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
