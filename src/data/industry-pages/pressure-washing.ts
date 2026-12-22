import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Pressure Washing", "trade": "pressure washing", "audience": "Pressure Washing Companies", "peers": "pressure washing companies", "slug": "pressure-washing"};

/** Hero photo: Pexels https://www.pexels.com/photo/5652626/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Pressure Washing Business",
  metaDescription: "Ads for house washing and driveway jobs, a website that books, every call answered and a CRM that rebooks every customer. Built for pressure washers.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/pressure-washing-house-siding-blurred-hero-background.webp",
    cutout: { src: "/images/services/pressure-washing-technician-rain-jacket-house-siding-cutout.webp", width: 1186, height: 1400, alt: "Pressure washing technician in a yellow rain jacket spraying house siding with a wand" },
  },
  intro: {
    heading: "One wash a year is not a business.",
    paragraphs: [
      "Pressure washing is easy to sell once. A homeowner sees their dirty siding or driveway, finds you, books a wash and loves the result. Then a year goes by, the house gets dirty again, and they search for someone new because nobody reminded them you exist.",
      "The weather doesn’t help. Spring and summer bring more calls than one truck can handle. Late fall and winter go quiet. Without a steady system, most owners spend the busy season answering texts at night and the slow season wondering where the next job is coming from.",
      "We build the system that smooths it out: Google and Meta ads for house washing, driveways, roofs and decks, a website that turns before-and-after photos into booked jobs, every call answered, and a CRM that rebooks every customer at the right time and offers add-ons like gutter cleaning. Commercial accounts get their own follow-up.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up that keeps the schedule full.",
    google: "Reach homeowners searching for house washing, driveway cleaning and soft washing.",
    meta: "Show your before-and-after work to homeowners in the neighborhoods you serve.",
    seo: "Show up in Google Maps and AI answers when homeowners search for a pressure washer.",
    websites: "Turn before-and-after photos into booked washes and quote requests.",
    crm: "Rebook every customer on schedule and track commercial accounts in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more pressure washing customers?", answer: "Show up where homeowners look, prove the result, and bring every customer back. We run Google and Meta ads for house washing, driveways and roofs, keep your Google Business Profile full of reviews and before-and-after photos, answer every call, and rebook past customers every year." },
      { question: "Do Google Ads work for pressure washing companies?", answer: "They work when they’re aimed at specific jobs in your service area. “House washing near me” and “roof soft wash” are buyers. “How to use a pressure washer” is not. We build campaigns around buying searches, track every call to a booked job, and turn spend up or down with your schedule." },
      { question: "How do I get pressure washing customers to book every year?", answer: "Remind them before they think of it. A CRM tracks when each job was done and sends a rebooking offer before the next season, often bundled with gutters or windows. Recurring customers smooth out the slow months and cost far less than finding new ones." },
      { question: "How do I get commercial pressure washing contracts?", answer: "Commercial work runs on relationships and follow-up. Property managers, HOAs, restaurants and storefronts need recurring cleaning, proof of insurance and a reliable schedule. We build separate pages, ads and follow-up for commercial accounts so they don’t get lost among residential leads." },
      { question: "How do I keep my pressure washing business busy in the slow season?", answer: "Fill the calendar before the slow season starts. Prebook spring jobs in the fall, push commercial and storefront work that runs year-round, and keep past customers warm with reminders. A steady system means winter is for planning, not panicking." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
