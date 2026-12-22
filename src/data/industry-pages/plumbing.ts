import type { IndustryPageContent } from './types';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Plumbing", "trade": "plumbing", "audience": "Plumbers", "peers": "plumbers", "slug": "plumbing"};

/** Hero photo: Pexels https://www.pexels.com/photo/6419128/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Plumbing Business",
  metaDescription: "Local Services Ads and Google Ads that ring the phone, every call answered 24/7 and a CRM that brings customers back. Built for plumbing companies.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/plumbing-pipes-blurred-hero-background.webp",
    cutout: { src: "/images/services/plumbing-hands-wrench-tightening-pipe-fitting-cutout.webp", width: 1596, height: 1400, alt: "Plumber’s hands tightening a pipe fitting with a wrench" },
  },
  intro: {
    heading: "In plumbing, the phone is the business.",
    paragraphs: [
      "Most plumbing jobs start with a problem that can’t wait. A water heater fails. A pipe bursts. A drain backs up the night before guests arrive. The homeowner searches, calls the first plumber they find, and hires whoever answers.",
      "That means a missed call is a lost job, and a plumber under a sink can’t answer the phone. It also means the jobs that grow the business, like water heater replacements, repipes and sewer lines, go to the companies that show up first in search and look the most trustworthy when they do.",
      "We build the system that catches those calls: Local Services Ads and Google Ads for emergency and high-value work, a Google profile full of reviews, every call answered 24/7 and booked onto your schedule, and a CRM that follows up on estimates, sends maintenance reminders and asks every customer for a review.",
      founderParagraph(n),
    ],
  },
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up that keeps the phone ringing.",
    google: "Win emergency and high-value plumbing searches with Google Ads and Local Services Ads.",
    meta: "Stay in front of local homeowners for water heaters, repipes and maintenance plans.",
    seo: "Show up in Google Maps and AI answers when homeowners need a plumber now.",
    websites: "Turn emergency visitors into calls and booked service appointments.",
    crm: "Track calls, estimates, jobs and maintenance plans in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more plumbing calls?", answer: "Show up first when something breaks, and answer every time. We run Local Services Ads and Google Ads for emergency and high-value searches, keep your Google Business Profile strong with steady reviews, and answer every call 24/7 so nothing goes to voicemail while you’re on a job." },
      { question: "Are Google Local Services Ads worth it for plumbers?", answer: "For most plumbers, yes. Local Services Ads appear at the top of search, carry Google’s screening badge, and charge per lead instead of per click. They reward fast response and strong reviews, so they work best when every call gets answered and every customer gets asked for a review." },
      { question: "Should plumbers run Google Ads and Local Services Ads together?", answer: "Usually. Local Services Ads bring direct calls for common jobs. Google search ads let you target specific, higher-value work like tankless water heaters, repipes or sewer line repair with their own pages. Running both, and tracking each to booked jobs, shows you where your best work comes from." },
      { question: "How do I answer plumbing calls when I’m on a job?", answer: "Use a call answering system that picks up 24/7, asks the right questions, checks the address against your service area and books the job or flags the emergency. You stay focused on the work in front of you, and every caller gets an answer instead of a voicemail." },
      { question: "How do plumbing companies get repeat customers?", answer: "Stay in touch after the job. A CRM can send water heater flush and maintenance reminders, offer a membership plan, and ask for a review while the customer is still happy. Past customers call back, refer neighbors, and cost far less to win than new ones." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
