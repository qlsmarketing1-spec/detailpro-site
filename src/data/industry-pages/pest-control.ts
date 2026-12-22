import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Pest Control", "trade": "pest control", "audience": "Pest Control Companies", "peers": "pest control companies", "slug": "pest-control"};

/** Hero photo: Pexels https://www.pexels.com/photo/19789837/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Pest Control Business",
  metaDescription: "Ads that bring in new customers, every call answered and a CRM that turns first treatments into recurring service plans. Built for pest control companies.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/pest-control-fog-yard-blurred-hero-background.webp",
    cutout: { src: "/images/services/pest-control-technician-fogging-yard-cutout.webp", width: 589, height: 1208, alt: "Pest control technician in a red suit fogging a yard for mosquitoes" },
  },
  intro: {
    heading: "One treatment is a job. A plan is a customer.",
    paragraphs: [
      "Most pest control customers call with a problem: ants in the kitchen, mice in the garage, wasps by the door. You solve it, they’re grateful, and then they disappear until the next problem, often calling whoever shows up first in search.",
      "The companies that grow turn those calls into recurring service plans. They offer the plan on the first visit, follow up after the treatment and keep every customer on a schedule. Their revenue stops depending on this week’s calls and starts building month over month.",
      "We build the system for it: Google Ads and Local Services Ads for the pests people search for in your area, ads timed to seasonal pest pressure, every call answered, a website that books, and a CRM that offers service plans, schedules recurring visits and asks for reviews.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up built around recurring plans.",
    google: "Win searches for pest control, termites, rodents and more with Google and Local Services Ads.",
    meta: "Reach homeowners ahead of seasonal pest pressure in the areas you serve.",
    seo: "Show up in Google Maps and AI answers when homeowners search for pest control.",
    websites: "Turn visitors into booked treatments and service plan sign-ups.",
    crm: "Manage recurring service plans, visits, renewals and reviews in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more pest control customers?", answer: "Show up when the problem appears and answer right away. We run Google Ads and Local Services Ads for the pests people search for in your area, keep your Google profile full of reviews, answer every call and book the first treatment. Then the CRM offers a service plan." },
      { question: "How do I sell more recurring pest control plans?", answer: "Offer the plan on the first visit, while the customer is relieved the problem is handled. Follow up after the treatment to check results and make the offer again. Quarterly or monthly plans give customers peace of mind and give you revenue that grows every month." },
      { question: "Do Google Ads work for pest control companies?", answer: "Yes. People searching for “pest control near me,” “termite inspection” or “mouse removal” usually want help now. We build campaigns by pest and service, target your service area, track every call to a booked treatment and shift spend as seasonal pests come and go." },
      { question: "When should a pest control company advertise?", answer: "Ahead of the season. Run ant and termite campaigns before spring swarms, mosquito and wasp campaigns before summer, and rodent campaigns before fall. Past customers should hear from you before each season too, with an offer to start or renew a plan." },
      { question: "How do pest control companies keep customers from canceling?", answer: "Stay visible between visits. Send a service report after each treatment, remind customers what you’re protecting them from each season, and respond fast to any callback. A CRM keeps that communication steady, so customers see the value of their plan." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
