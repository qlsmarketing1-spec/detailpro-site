import type { IndustryPageContent } from './types';
import { AUTOMOTIVE_CLIENTS, DETAILING_PROOF } from './automotive';

const page: IndustryPageContent = {
  metaTitle: 'Grow Your Car Detailing Business',
  metaDescription:
    'Ads, a website that books, every call answered and a CRM that rebooks customers. Service Foundry builds the system behind growing car detailing companies.',
  updated: '2026-12-22',
  hero: {
    h1: 'Build a bigger detailing business. Not a busier job.',
    sub: 'We build your customer acquisition, technology and automated business infrastructure so you can focus on scaling your detailing company.',
    plate: '/images/heroes/car-detailing-rinse-mist-blurred-hero-background.webp',
    cutout: {
      src: '/images/services/car-detailing-wet-black-car-headlight-cutout.webp',
      width: 1328,
      height: 1400,
      alt: 'Black car headlight and chrome grille beaded with water during a car detailing rinse',
    },
  },
  intro: {
    heading: 'Detailing is easy to start. Hard to grow.',
    paragraphs: [
      'Most detailers hit the same wall. The work is good. The reviews are good. The calendar still swings with the weather. Leads come in through texts, DMs and missed calls. Quotes go out and never get a follow-up. The customer who loved their interior detail in April never hears from you again.',
      'Car detailing marketing rarely fails for lack of effort. It fails because the pieces don’t talk to each other. Ads run without tracking. The website looks fine but doesn’t book. The CRM, if there is one, holds names and nothing else.',
      'We build the whole system around your detailing company. Google and Meta ads bring in detailing, ceramic coating and paint correction leads. A website turns local searches into booked jobs. Every call gets answered, even when you’re mid-wash. A CRM sends maintenance reminders, asks for reviews and rebooks past customers. Reporting shows which jobs actually make you money.',
      'Our founder built one of the largest detailing companies in Minneapolis within a year by bringing modern systems to an old-fashioned industry. That’s the system we build for you, whether you run a mobile rig or a shop.',
    ],
  },
  proof: DETAILING_PROOF,
  pastClients: AUTOMOTIVE_CLIENTS,
  capabilities: {
    heading: 'Everything you need to grow your detailing company.',
    items: [
      {
        icon: 'target',
        title: 'Car Detailing Marketing',
        body: 'One plan for ads, search, reviews and follow-up, run as a single system.',
        href: '/industries/car-detailing/marketing',
      },
      {
        icon: 'click',
        title: 'Google Ads for Detailers',
        body: 'Generate high-intent detailing and ceramic coating leads.',
        href: '/industries/car-detailing/google-ads',
      },
      {
        icon: 'megaphone',
        title: 'Meta Ads for Detailers',
        body: 'Fill your calendar with Facebook and Instagram ads that book.',
        href: '/industries/car-detailing/meta-ads',
      },
      {
        icon: 'pin',
        title: 'Car Detailing SEO',
        body: 'Show up in Google Search, Maps and AI answers when car owners look for a detailer.',
        href: '/industries/car-detailing/seo',
      },
      {
        icon: 'globe',
        title: 'Car Detailing Websites',
        body: 'Convert website visitors into paying customers.',
        href: '/industries/car-detailing/websites',
      },
      {
        icon: 'users',
        title: 'Car Detailing CRM',
        body: 'Manage leads, customers and appointments.',
        href: '/industries/car-detailing/crm',
      },
      {
        icon: 'workflow',
        title: 'Business Automation',
        body: 'Automate follow-ups, reminders and review requests.',
        href: '/technology/automation',
      },
      {
        icon: 'chart',
        title: 'Business Intelligence',
        body: 'Understand which activities actually generate revenue.',
        href: '/technology',
      },
    ],
  },
  faq: {
    heading: 'Questions detailers ask before they apply.',
    items: [
      {
        question: 'How do I get more customers for my car detailing business?',
        answer:
          'Three things working together: show up where people search, answer fast, and bring customers back. We run Google and Meta ads aimed at detailing and ceramic coating searches, keep your Google Business Profile and reviews strong, answer every call, and follow up on every quote. Then the CRM rebooks past customers, so you aren’t starting from zero every month.',
      },
      {
        question: 'Do Google Ads work for detailers?',
        answer:
          'They work when they’re aimed at buyers, not browsers. Someone searching “ceramic coating near me” is ready to book. Someone searching “how to clean leather seats” isn’t. We build campaigns around high-intent searches in your service area, track every call and form to a booked job, and raise or lower spend with your schedule.',
      },
      {
        question: 'Google Ads or Meta Ads: which is better for a detailing business?',
        answer:
          'They do different jobs. Google catches people already looking for a detailer. Meta puts your work in front of car owners who weren’t searching yet, which is how you fill slow weeks and sell maintenance plans. Most detailers need both, weighted to their market and season.',
      },
      {
        question: 'How does local SEO work for car detailers?',
        answer:
          'Most detailing searches end on Google Maps. Ranking there comes down to your Google Business Profile, a steady flow of reviews, a website with a page for each service and area you cover, and consistent business details across the web. The same signals help you show up when people ask AI tools for a detailer. We set up and maintain all of it.',
      },
      {
        question: 'Do I need a CRM for my detailing business?',
        answer:
          'If you want repeat customers, yes. A detailing customer should come back every few months for maintenance. Without a CRM, that depends on your memory. With one, reminders, review requests and rebooking go out on their own, and every lead and quote lives in one place.',
      },
      {
        question: 'Do you work with mobile detailers and detailing shops?',
        answer:
          'Yes. Mobile detailers need ads targeted to their service area and booking that checks the address before the job lands on the schedule. Shops need to keep bays full and sell higher-ticket work like ceramic coating and paint correction. The system is built around how your business runs.',
      },
      {
        question: 'Will you work with other detailers in my area?',
        answer:
          'No. We only take one partner per trade in each market, so we’re never building the same system for the shop down the street.',
      },
      {
        question: 'Do you take equity in my detailing company?',
        answer:
          'No. You keep 100% of your business, your brand and every decision. We take no equity, ever. We get paid when you get paid.',
      },
    ],
  },
  close: { heading: 'Build a bigger detailing business.' },
};

export default page;
