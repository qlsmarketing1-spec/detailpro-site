import type { IndustryPageContent } from './types';
import { AUTOMOTIVE_CLIENTS, AUTOMOTIVE_PROOF } from './automotive';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Window Tint", "trade": "window tint", "audience": "Tint Shops", "peers": "tint shops", "slug": "window-tint"};

/** Hero photo: Pexels https://www.pexels.com/photo/29807870/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Window Tint Business",
  metaDescription: "Google and Meta ads that fill the tint bay, a website that books, every call answered and a CRM that follows up. Built for window tint shops.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/window-tint-overcast-sky-blurred-hero-background.webp",
    cutout: { src: "/images/services/window-tint-black-hatchback-tinted-rear-windows-cutout.webp", width: 1600, height: 1278, alt: "Black hatchback with dark tinted rear windows, shown from behind" },
  },
  intro: {
    heading: "Tint buyers want an answer today.",
    paragraphs: [
      "Most people shopping for window tint are ready to book this week. They search “window tint near me,” call the first few shops and go with whoever picks up and gives a straight answer on price, film options and timing.",
      "That makes tint a speed business. A missed call during an install is a lost job. A website that doesn’t explain ceramic versus carbon film sends people to the shop that does. And a busy month followed by a dead one usually means the marketing was never steady to begin with.",
      "We build the system that keeps your bays full: Google ads split by service so you know what pays, Meta ads that show your work to local drivers, a website that answers the common questions, every call answered, and a CRM that follows up on quotes and asks every customer for a review.",
      founderParagraph(n),
    ],
  },
  proof: AUTOMOTIVE_PROOF,
  pastClients: AUTOMOTIVE_CLIENTS,
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up that keeps the bays full.",
    google: "Capture people searching for window tint, ceramic tint and tint shops near them.",
    meta: "Show your tint jobs to local drivers and fill slow weeks.",
    seo: "Show up in Google Maps and AI answers when drivers search for tint shops.",
    websites: "Answer film and price questions and turn visitors into booked appointments.",
    crm: "Track calls, quotes and appointments, and follow up automatically.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more window tint customers?", answer: "Be the shop that shows up first and answers fastest. That means Google ads and a strong Google Business Profile for local tint searches, steady reviews, a website that explains film options, and every call answered. Then ask every customer for a review and a referral." },
      { question: "Do Google Ads work for tint shops?", answer: "Yes. Tint searches are local and ready to buy. We split campaigns by service, like automotive tint, ceramic tint and residential or commercial film, so you can see which work is profitable. Every call and form is tracked to a booked appointment, not just a click." },
      { question: "Should I advertise ceramic tint separately?", answer: "Usually, yes. Ceramic tint buyers search differently and spend more. Separate ads and a separate page for ceramic film let you talk about heat rejection and clarity instead of price, and show you exactly how much ceramic work your marketing brings in." },
      { question: "How do I get more reviews for my tint shop?", answer: "Ask every customer, every time, while they’re still happy with the car. A CRM can text a review request right after pickup with a direct link to your Google profile. Steady reviews help you rank in Google Maps and win the comparison when buyers call around." },
      { question: "Do you work with residential and commercial window film?", answer: "Yes. Flat glass work needs different ads, different pages and a longer follow-up than auto tint, because homeowners and property managers take longer to decide. We build each line of business so it gets its own leads." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
