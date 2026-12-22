import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Residential Cleaning", "trade": "cleaning", "audience": "Cleaning Companies", "peers": "cleaning companies", "slug": "residential-cleaning"};

/** Hero photo: Pexels https://www.pexels.com/photo/28576636/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your House Cleaning Business",
  metaDescription: "Ads that bring in recurring house cleaning clients, a website that books, every call answered and a CRM that keeps clients coming back.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/residential-cleaning-grey-wall-blurred-hero-background.webp",
    cutout: { src: "/images/services/residential-cleaning-yellow-gloves-sponge-spray-bottle-cutout.webp", width: 1600, height: 1301, alt: "Yellow-gloved hands holding a blue sponge and spray bottle for house cleaning" },
  },
  intro: {
    heading: "Recurring clients are the whole business.",
    paragraphs: [
      "A one-time deep clean pays once. A client on a weekly or biweekly schedule pays every month for years. The cleaning companies that grow are the ones that turn first-time customers into recurring clients, and keep them.",
      "Most cleaning businesses lose that client somewhere along the way. The inquiry comes in while you’re on a job and nobody answers for hours. The first clean goes well but nobody offers a schedule. A cancellation leaves a hole in the week that never gets filled.",
      "We build the system that keeps your schedule full: Google and Meta ads for house cleaning, deep cleans and move-in and move-out cleans, a website that books, every inquiry answered fast, and a CRM that offers recurring service, sends reminders, fills cancellations from a waitlist and asks for reviews.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up built around recurring clients.",
    google: "Reach people searching for house cleaning, maid service and deep cleans near them.",
    meta: "Reach busy households and new movers in the neighborhoods you serve.",
    seo: "Show up in Google Maps and AI answers when people search for a house cleaner.",
    websites: "Turn visitors into booked cleans and recurring service sign-ups.",
    crm: "Manage recurring schedules, reminders, cancellations and reviews in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more house cleaning clients?", answer: "Show up in local search, answer every inquiry fast, and earn trust before the first visit. We run Google and Meta ads for house cleaning and deep cleans, build your Google reviews, answer every call and message, and follow up until the first clean is booked." },
      { question: "How do I turn one-time cleans into recurring clients?", answer: "Offer the schedule at the right moment, right after a clean they loved. Make it easy with weekly, biweekly and monthly options, and let the CRM handle reminders and rebooking. Move-in and move-out clients are a strong source, because new homeowners need a cleaner they can keep." },
      { question: "Do Google Ads work for cleaning companies?", answer: "Yes, when they target buying searches like “house cleaning near me,” “maid service” or “move out cleaning” in your area. We track every call and form to a booked clean and steer budget toward the services that turn into recurring clients." },
      { question: "How do cleaning companies build trust with new clients?", answer: "People are letting you into their home, so trust is the sale. Show real reviews, explain your process and what’s included, mention insurance and background checks if you have them, and respond quickly. A consistent team in each recurring home helps clients stay for years." },
      { question: "How do I fill cancellations in my cleaning schedule?", answer: "Keep a waitlist and let the system work it. When a recurring client cancels or skips, a CRM can text one-time and waitlisted customers to offer the open slot. A filled gap is revenue you’d otherwise lose, and it often turns into a new recurring client." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
