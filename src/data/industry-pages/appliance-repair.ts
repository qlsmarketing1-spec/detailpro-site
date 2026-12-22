import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Appliance Repair", "trade": "appliance repair", "audience": "Appliance Repair Companies", "peers": "appliance repair companies", "slug": "appliance-repair"};

/** Hero photo: Pexels https://www.pexels.com/photo/37492290/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Appliance Repair Business",
  metaDescription: "Ads for washer, dryer and refrigerator repair calls, every call answered and a CRM that brings customers back. Built for appliance repair companies.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/appliance-repair-workshop-blurred-hero-background.webp",
    cutout: { src: "/images/services/appliance-repair-technician-hands-appliance-motor-cutout.webp", width: 740, height: 1400, alt: "Appliance repair technician’s hands working on an appliance motor" },
  },
  intro: {
    heading: "The tech who answers gets the job.",
    paragraphs: [
      "When a fridge stops cooling or a washer won’t drain, the homeowner wants it fixed today. They search for the appliance and the problem, call a few companies and book whoever answers and can come soonest.",
      "Independent repair companies also compete with big-box warranty plans and national chains. They win on speed, reviews and service, but only if customers can find them and reach them. A tech on a job can’t answer the phone, and a missed call is a job that went somewhere else.",
      "We build the system that catches those calls: Google Ads and Local Services Ads for the appliances and brands you repair, every call answered and booked onto your schedule, a website with a page for each service, and a CRM that follows up, tracks repeat households and asks every customer for a review.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up that keeps your techs booked.",
    google: "Win searches for washer, dryer, refrigerator and oven repair in your area.",
    meta: "Stay in front of local homeowners so they call you first when something breaks.",
    seo: "Show up in Google Maps and AI answers when homeowners search for appliance repair.",
    websites: "Turn visitors into booked repairs with a page for each appliance you fix.",
    crm: "Track calls, jobs, parts orders and repeat households in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more appliance repair calls?", answer: "Be easy to find and quick to reach. We run Google Ads and Local Services Ads for the appliances and brands you service, keep your Google profile full of reviews, build a page for each repair type and answer every call so a busy tech never misses a job." },
      { question: "Do Google Ads work for appliance repair businesses?", answer: "Yes. Searches like “refrigerator repair near me” or “washer not draining repair” come from people who want help now. We build campaigns by appliance and service area, track every call to a booked repair and keep budget focused on the work that pays best." },
      { question: "How do appliance repair companies compete with big-box warranties?", answer: "With speed and service. Warranty programs can take days to send someone. An independent company that answers right away, shows up sooner and has strong reviews wins the customer who just wants their appliance working, and earns their next call too." },
      { question: "Should I create separate pages for each appliance and brand?", answer: "Yes, for the work you want more of. People search for the specific appliance and often the brand. A page for each, like refrigerator repair or dryer repair, helps you show up for those searches and tells the customer you fix exactly what they have." },
      { question: "How do I get repeat appliance repair customers?", answer: "Most households own several appliances, and each one will need service eventually. Keep every customer in a CRM, send maintenance tips and reminders, and ask for a review after each job. When the next appliance breaks, they call the company they already trust." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
