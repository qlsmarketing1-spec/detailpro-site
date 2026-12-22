import type { IndustryPageContent } from './types';
import { AUTOMOTIVE_CLIENTS, AUTOMOTIVE_PROOF } from './automotive';
import { capabilities, closeHeading, faqHeading, founderParagraph, heroCopy, sharedFaqs, type Nouns } from './helpers';

const n: Nouns = {"stem": "PPF", "trade": "PPF", "audience": "PPF Installers", "peers": "PPF installers", "slug": "ppf"};

/** Hero photo: Pexels https://www.pexels.com/photo/10126665/ (free license). */
const page: IndustryPageContent = {
  metaTitle: "Grow Your PPF Installation Business",
  metaDescription: "Ads that reach car owners ready for paint protection film, a website that books and a CRM that follows up on every quote. Built for PPF installers.",
  updated: '2026-12-22',
  hero: {
    ...heroCopy(n),
    plate: "/images/heroes/ppf-install-bay-blurred-hero-background.webp",
    cutout: { src: "/images/services/ppf-installer-squeegee-paint-protection-film-car-hood-cutout.webp", width: 1600, height: 618, alt: "Installer squeegeeing paint protection film across a car hood in a PPF install bay" },
  },
  intro: {
    heading: "Every PPF customer shops around.",
    paragraphs: [
      "Paint protection film is a big purchase, and buyers do their homework. They compare installers, read reviews, ask about film brands and warranties, and get more than one quote. The shop that answers first and explains best usually wins.",
      "Most installers lose those buyers in the gaps. A call goes to voicemail during an install. A quote goes out and nobody follows up. The website shows a logo and a phone number but none of the work that would close the sale.",
      "We build the system that keeps buyers moving: ads that reach owners of new and high-end cars, a website that shows your installs up close, every call answered, and a CRM that follows up on every quote until it’s a yes or a no. Your tint and coating customers get offered film when it fits.",
      founderParagraph(n),
    ],
  },
  proof: AUTOMOTIVE_PROOF,
  pastClients: AUTOMOTIVE_CLIENTS,
  capabilities: capabilities(n, {
    marketing: "One plan for ads, search, reviews and follow-up, built for high-ticket film work.",
    google: "Reach drivers searching for paint protection film and clear bra installers near them.",
    meta: "Show your installs to new-car owners in your area before they pick a shop.",
    seo: "Show up in Google Maps and AI answers when buyers compare PPF installers.",
    websites: "Show the work, explain the film and turn visitors into booked consultations.",
    crm: "Track every quote, install and warranty in one place, with follow-ups built in.",
  }),
  faq: {
    heading: faqHeading(n),
    items: [
      { question: "How do I get more PPF customers?", answer: "Be visible where buyers research, then win the comparison. That means ads aimed at owners of newer and high-end vehicles, a Google profile full of reviews and install photos, a website that explains coverage options, and fast follow-up on every quote. Your past tint and coating customers are a strong first audience." },
      { question: "Do Google Ads work for paint protection film installers?", answer: "They do when they target buying searches like “PPF near me,” “clear bra installation” or film brands plus your city. We keep budget off research searches, track calls and forms to booked installs, and split campaigns by service so you can see which work is worth the spend." },
      { question: "How do I compete with cheaper PPF shops?", answer: "Don’t compete on price. Compete on proof. Show close-ups of your edges and wrapped panels, explain the film and warranty you use, and answer questions faster than anyone else. Buyers spending real money on film pick the installer they trust, not the cheapest quote." },
      { question: "Why do PPF quotes go cold?", answer: "Usually because nobody follows up. Buyers collect several quotes and take days or weeks to decide. A CRM sends a follow-up, answers common questions and checks back at the right time, so your quote is still in front of them when they’re ready to book." },
      { question: "Should I offer PPF with ceramic coating and tint?", answer: "Yes, when the work fits the car. Many buyers protect the front end with film, coat the rest and tint the windows. We set up quotes and follow-ups that show each customer the package that fits, so a single install can become a full protection job." },
      ...sharedFaqs(n),
    ],
  },
  close: { heading: closeHeading(n) },
};

export default page;
