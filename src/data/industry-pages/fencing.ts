import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Fencing", "trade": "fence", "audience": "Fence Contractors", "peers": "fence contractors", "slug": "fencing"};

/** Hero photo: Pexels https://www.pexels.com/photo/8447779/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Fence Company",
  metaDescription: "Ads that bring in fence installation estimates, every call answered and a CRM that follows up until the job is signed. Built for fence contractors.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/fencing-wood-fence-blurred-hero-background.webp",
    cutout: { src: "/images/services/fencing-contractor-hammer-tool-belt-wood-fence-cutout.webp", width: 1295, height: 1400, alt: "Fence contractor with a hammer and tool belt beside a wooden fence" },
  },
  intro: {
    heading: "Fence jobs are won after the estimate.",
    paragraphs: [
      "A new fence is a big project. Homeowners research materials, compare a few contractors, check HOA rules and take their time deciding. Most of the work of winning the job happens after you walk the property and send the estimate.",
      "That’s where most fence companies lose. The estimate goes out and nobody follows up. Spring brings more requests than the office can keep up with, while winter goes quiet. And the company with better photos and more reviews wins jobs that a better installer lost.",
      "We build the system that closes more of those jobs: Google and Meta ads for the fence types and materials you install, a website full of project photos, every call answered, and a CRM that follows up on every estimate, answers common questions and keeps your crews booked through the season.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up that turns estimates into jobs.",
    google: "Reach homeowners searching for fence installation by material and city.",
    meta: "Show your finished fences to homeowners in the neighborhoods you serve.",
    seo: "Show up in Google Maps and AI answers when homeowners search for fence companies.",
    websites: "Show your projects and turn visitors into estimate requests.",
    crm: "Track estimates, follow-ups, permits and crews in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more fence installation leads?", answer: "Show up for the searches homeowners make and prove your work. We run Google and Meta ads for the fence types you install, keep your Google profile full of project photos and reviews, answer every call and follow up on every estimate until it’s signed or closed." },
      { question: "Do Google Ads work for fence companies?", answer: "Yes, when they target specific searches. Homeowners search by material and place, like “vinyl privacy fence” or “fence company near me” plus your city. We build campaigns around the fences you want to sell, track calls and forms to estimates and steer budget toward the jobs that pay best." },
      { question: "How do I close more fence estimates?", answer: "Follow up quickly and keep following up. Homeowners often get several bids and take weeks to decide. A CRM sends a follow-up after the estimate, answers common questions about materials and timelines, and checks back so your bid is still in front of them when they’re ready." },
      { question: "When should a fence company advertise?", answer: "Ahead of the busy season. Most homeowners plan fence projects in late winter and spring, so start campaigns before demand peaks and fill the calendar early. Commercial work, repairs and gates can help keep crews busy when residential demand slows down." },
      { question: "How do fence contractors get more referrals?", answer: "Ask for them, and make it easy. Neighbors notice a new fence, so a yard sign during and after the install, a referral offer and a follow-up text after the job all help. Realtors, builders and landscapers can send steady work your way too." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
