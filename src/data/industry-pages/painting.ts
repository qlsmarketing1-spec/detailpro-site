import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Painting", "trade": "painting", "audience": "Painters", "peers": "painters", "slug": "painting"};

/** Hero photo: Pexels https://www.pexels.com/photo/7218001/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Painting Business",
  metaDescription: "Ads for interior and exterior painting estimates, every call answered and a CRM that follows up on every bid. Built for painting contractors.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/painting-white-wall-blurred-hero-background.webp",
    cutout: { src: "/images/services/painting-house-painter-roller-white-wall-cutout.webp", width: 1214, height: 1400, alt: "House painter rolling white paint onto an interior wall" },
  },
  intro: {
    heading: "Painting jobs are won on follow-up.",
    paragraphs: [
      "Homeowners rarely hire the first painter they talk to. They get a few estimates, compare prices and reviews, and take their time. The painter who answers quickly, shows up on time and follows up on the bid usually gets the job.",
      "Most painting companies lose work in the follow-up. The estimate goes out and nobody checks back. Exterior season fills the calendar, then interior work has to carry the winter. And past customers who would happily hire you again never hear from you.",
      "We build the system that wins more bids: Google and Meta ads for interior, exterior and cabinet painting, a website full of before-and-after photos, every call answered, and a CRM that follows up on every estimate, stays in touch with past customers and asks every one for a review.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up that turns estimates into jobs.",
    google: "Reach homeowners searching for interior, exterior and cabinet painters near them.",
    meta: "Show your before-and-after work to homeowners in the areas you serve.",
    seo: "Show up in Google Maps and AI answers when homeowners search for painters.",
    websites: "Turn before-and-after photos into estimate requests.",
    crm: "Track estimates, follow-ups, jobs and past customers in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more painting jobs?", answer: "Show up where homeowners look, then win the bid with follow-up. We run Google and Meta ads for the painting work you want, keep your Google profile full of reviews and project photos, answer every call, and follow up on every estimate until it’s booked." },
      { question: "How do I win more painting estimates?", answer: "Respond fast, show up on time and follow up. Send a clear, professional estimate the same day if you can, then check back with answers to common questions about prep, paint and timing. A CRM keeps those follow-ups going so no bid goes cold." },
      { question: "Do Google Ads work for painting contractors?", answer: "Yes, when they target buying searches like “interior painters near me,” “exterior house painting” or “cabinet painting” plus your city. We split campaigns by service, track calls and forms to booked estimates and focus spend on the jobs that pay best." },
      { question: "How do painters stay busy in the winter?", answer: "Shift the marketing indoors. Push interior rooms, cabinets and commercial work in the colder months, and prebook exterior jobs for spring before the season starts. Past customers are a strong source of winter interior work." },
      { question: "How do painting companies get more referrals and repeat work?", answer: "Stay in touch after the job. Ask for a review and a referral when the customer is happiest, then check in about the next room or the exterior. A CRM sends those messages at the right time, so past customers come back and send friends your way." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
