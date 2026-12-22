import type { IndustryPageContent } from './types';
import { AUTOMOTIVE_CLIENTS, AUTOMOTIVE_PROOF } from './automotive';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "Ceramic Coating", "trade": "ceramic coating", "audience": "Coating Shops", "peers": "coating installers", "slug": "ceramic-coating"};

/** Hero photo: Pexels https://www.pexels.com/photo/5233262/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your Ceramic Coating Business",
  metaDescription: "Ads that find coating buyers, a website that books, every call answered and a CRM that brings customers back for maintenance. Built for coating shops.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/ceramic-coating-red-paint-blurred-hero-background.webp",
    cutout: { src: "/images/services/ceramic-coating-dual-action-polisher-red-car-paint-cutout.webp", width: 1415, height: 1377, alt: "Hands running a dual-action polisher over red car paint before a ceramic coating" },
  },
  intro: {
    heading: "People don’t buy coatings they don’t understand.",
    paragraphs: [
      "Ceramic coating is a high-ticket service most car owners can’t explain. They’ve heard of it. They don’t know what it does, how long it lasts or why your price beats the spray bottle at the parts store. So they ask a few questions, get a quote and disappear.",
      "The shops that grow fix that before the call. Their ads reach owners of newer cars, not bargain hunters. Their website explains coatings in plain words and shows the work up close. Every inquiry gets an answer in minutes, and every quote gets a follow-up.",
      "Then the real money shows up after the install. Many coatings need inspections and maintenance washes to stay in warranty, which gives you a reason to see every customer again. We build the reminders, rebooking and review requests that turn one coating into years of work.",
      founderParagraph(n),
    ],
  },
  proof: AUTOMOTIVE_PROOF,
  pastClients: AUTOMOTIVE_CLIENTS,
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up, built around high-ticket coating jobs.",
    google: "Reach car owners searching for ceramic coating in your area, not DIY shoppers.",
    meta: "Put your finished work in front of new-car owners before they pick a shop.",
    seo: "Rank in Google Maps and AI answers when people search for coating near them.",
    websites: "Explain coatings clearly and turn visitors into booked consultations.",
    crm: "Track quotes, installs, warranty inspections and maintenance visits in one place.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more ceramic coating customers?", answer: "Reach people who already value their car, then make the decision easy. We run Google and Meta ads aimed at owners of newer and higher-end vehicles, build a website that explains coatings in plain language, and follow up on every quote. Referral partners like dealerships and body shops can add steady work on top." },
      { question: "Do Google Ads work for ceramic coating shops?", answer: "Yes, when they target buyers. Searches like “ceramic coating near me” or “ceramic coating for Tesla” come from people ready to book. Searches like “best ceramic spray” don’t. We build campaigns around buying searches in your service area and track every call and form to a booked install." },
      { question: "How do I explain ceramic coating to customers who have never heard of it?", answer: "Skip the chemistry. Show what it does: water beading off the paint, easier washes, a deeper gloss that lasts. Your website, ads and quotes should all answer the same three questions in plain words: what it protects against, how long it lasts and how to care for it." },
      { question: "How do I turn coating customers into repeat customers?", answer: "Many coatings need periodic inspections and maintenance washes to keep their warranty. That gives you a built-in reason to see every customer again. A CRM sends the reminders, books the visit and asks for a review, so the follow-up happens even when you’re busy in the bay." },
      { question: "Should I sell ceramic coating with PPF or window tint?", answer: "Usually, yes. Someone protecting their paint is often a good fit for paint protection film on the front end or window tint. We set up your website, quotes and follow-ups so each customer sees the services that fit their car, without a hard sell." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
