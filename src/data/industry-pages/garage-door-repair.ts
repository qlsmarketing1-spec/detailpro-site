import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Garage Door Repair", "trade": "garage door", "audience": "Garage Door Companies", "peers": "garage door companies", "slug": "garage-door-repair"};

/** Hero photo: Pexels https://www.pexels.com/photo/12127816/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Garage Door Business",
  metaDescription: "Local Services Ads and Google Ads for repair calls, every call answered 24/7 and a CRM that brings customers back. Built for garage door companies.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/garage-door-driveway-blurred-hero-background.webp",
    cutout: { src: "/images/services/garage-door-white-residential-garage-cutout.webp", width: 1600, height: 843, alt: "White residential garage door on a home with climbing roses beside it" },
  },
  intro: {
    heading: "A broken spring won’t wait for a callback.",
    paragraphs: [
      "Most garage door calls are urgent. A spring snaps, the car is stuck inside, or the door won’t close at night. The homeowner searches, calls the first company they see and books whoever answers with a time today.",
      "That makes speed the whole game. A missed call goes straight to a competitor. Showing up near the top of search depends on reviews and a complete Google profile. And the bigger jobs, like new doors and openers, go to the company that looked trustworthy enough to call first.",
      "We build the system that wins those calls: Local Services Ads and Google Ads for repair and installation, every call answered 24/7 and booked onto your schedule, a website that turns urgent visitors into calls, and a CRM that follows up on door and opener quotes, sends tune-up reminders and asks for reviews.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up that keeps the phone ringing.",
    google: "Win garage door repair and spring replacement searches with Google and Local Services Ads.",
    meta: "Promote new doors, openers and tune-ups to homeowners in your area.",
    seo: "Show up in Google Maps and AI answers when a homeowner’s door breaks.",
    websites: "Turn urgent visitors into calls and booked repair appointments.",
    crm: "Track calls, jobs, quotes and tune-up reminders in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more garage door repair calls?", answer: "Show up first for urgent searches and answer every call. We run Local Services Ads and Google Ads for repair and spring replacement, keep your Google profile strong with steady reviews, and answer every call 24/7 so a broken door never reaches voicemail." },
      { question: "Are Local Services Ads good for garage door companies?", answer: "For most, yes. They appear at the top of search for urgent repair queries and charge per lead rather than per click. Garage door companies have to complete Google’s screening before their ads can run, and the ads reward fast answers and strong reviews, so they work best with a system that picks up every call." },
      { question: "How do I sell more garage door installations?", answer: "Repairs open the door. Every service call is a chance to spot an aging door or opener, quote the upgrade and follow up. A CRM keeps those quotes moving, and Google and Meta ads for new doors reach homeowners who are already planning a project." },
      { question: "How do garage door companies compete with big national brands?", answer: "Answer faster and look local. Homeowners with a stuck door want someone who picks up and shows up today. A strong Google profile with real reviews, clear service-area pages and a 24/7 answering system help an independent company win the calls the big names miss." },
      { question: "How do I get more reviews for my garage door company?", answer: "Ask every customer right after the door works again, while they’re relieved. A text with a direct link to your Google profile makes it easy. Steady reviews move you up in Google Maps and Local Services Ads, which brings in more calls." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
