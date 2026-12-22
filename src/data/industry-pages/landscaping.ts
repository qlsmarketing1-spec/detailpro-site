import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Landscaping", "trade": "landscaping", "audience": "Landscapers", "peers": "landscapers", "slug": "landscaping"};

/** Hero photo: Pexels https://www.pexels.com/photo/38936347/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Landscaping Business",
  metaDescription: "Ads that bring in maintenance contracts and installs, a website that books, every call answered and a CRM that renews customers every season.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/landscaping-garden-blurred-hero-background.webp",
    cutout: { src: "/images/services/landscaping-hands-hedge-shears-trimming-cutout.webp", width: 1600, height: 548, alt: "Hands trimming a hedge with orange-handled shears during landscape maintenance" },
  },
  intro: {
    heading: "Your crews can’t grow one season at a time.",
    paragraphs: [
      "Landscaping runs on the calendar. Spring brings more calls than you can return. Summer is maintenance. Fall is cleanups. Then it goes quiet, and every spring you start over trying to win back customers and find new ones before your competitors do.",
      "The businesses that break out of that cycle sell maintenance contracts, not one-off jobs. They keep their routes tight so crews spend more time working than driving. And they follow up on every design and install estimate, because those bigger jobs decide whether the year is good or great.",
      "We build the system behind that: Google and Meta ads timed to your seasons, a website that turns visitors into estimates, every call answered, and a CRM that renews maintenance customers, follows up on estimates and offers seasonal add-ons like cleanups, mulch and aeration.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up timed to your seasons.",
    google: "Reach homeowners searching for lawn care, landscaping and landscape design near them.",
    meta: "Show your installs and maintenance work to homeowners on the routes you want.",
    seo: "Show up in Google Maps and AI answers when homeowners search for a landscaper.",
    websites: "Turn visitors into estimate requests for maintenance and installs.",
    crm: "Track estimates, maintenance contracts, renewals and crews in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more landscaping clients?", answer: "Be visible when homeowners are deciding, and keep the ones you win. We run Google and Meta ads timed to spring and fall, keep your Google profile full of reviews and project photos, answer every call, and follow up on every estimate. Then the CRM renews your maintenance customers each season." },
      { question: "How do I get more landscape maintenance contracts?", answer: "Sell the contract, not the visit. Offer weekly or seasonal maintenance at every first job and every cleanup, and make renewal automatic. Contracts give your crews steady work, make scheduling easier and carry the business through the months when install work slows down." },
      { question: "Do Google Ads work for landscaping companies?", answer: "They work when they target buying searches and the right areas. “Lawn care service near me” and “landscape design” plus your city are buyers. We focus spend on the neighborhoods that fit your routes, track every call and form to an estimate, and shift budget as the season changes." },
      { question: "When should a landscaping company advertise?", answer: "Before homeowners start calling around. Run spring campaigns in late winter, fall cleanup campaigns in late summer, and send maintenance renewals to past customers before each season. Advertising ahead of demand books your calendar while competitors are still catching up." },
      { question: "How do I keep landscaping crews busy in the off-season?", answer: "Line up work that fits the colder months, like snow removal, holiday lighting, hardscaping or design planning for spring installs. Then prebook spring maintenance before the season ends. A CRM sends those offers on time so the off-season stays productive." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
