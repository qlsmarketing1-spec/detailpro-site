import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PlaceholderPage from '@/components/layout/PlaceholderPage';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import IndustryRoot from '@/components/industry/IndustryRoot';
import IndustryHero from '@/components/industry/IndustryHero';
import IndustryIntro from '@/components/industry/IndustryIntro';
import IndustryProof from '@/components/industry/IndustryProof';
import IndustryClients from '@/components/industry/IndustryClients';
import IndustryCapabilities from '@/components/industry/IndustryCapabilities';
import IndustryProcess from '@/components/industry/IndustryProcess';
import IndustryFaq from '@/components/industry/IndustryFaq';
import IndustryClose from '@/components/industry/IndustryClose';
import '@/components/industry/industry.css';
import { INDUSTRIES, INDUSTRY_SERVICES, getIndustry, robotsFor, type Industry } from '@/data/site-map';
import { DEFAULT_PROCESS, getIndustryPage, type IndustryPageContent } from '@/data/industry-pages';
import { ORG_ID, SITE_URL, WEBSITE_ID } from '@/lib/site';

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

/** Share images come from opengraph-image.tsx and twitter-image.tsx in this folder. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = getIndustry((await params).industry);
  if (!industry) return {};
  const page = getIndustryPage(industry.slug);
  const url = `/industries/${industry.slug}`;
  return {
    title: page?.metaTitle ?? industry.name,
    description: page?.metaDescription,
    alternates: { canonical: url },
    robots: robotsFor(industry.live),
    ...(page && {
      openGraph: {
        type: 'website',
        siteName: 'Service Foundry',
        title: page.metaTitle,
        description: page.metaDescription,
        url,
      },
      twitter: {
        card: 'summary_large_image',
        title: page.metaTitle,
        description: page.metaDescription,
      },
    }),
  };
}

const crumbsFor = (industry: Industry) => [
  { label: 'Home', href: '/' },
  { label: 'Industries', href: '/industries' },
  { label: industry.name, href: `/industries/${industry.slug}` },
];

/** One @graph per page: WebPage, BreadcrumbList, Service and FAQPage, tied to the layout's Organization and WebSite. */
function jsonLd(industry: Industry, page: IndustryPageContent) {
  const url = `${SITE_URL}/industries/${industry.slug}`;
  const crumbs = crumbsFor(industry);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        dateModified: page.updated,
        inLanguage: 'en-US',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}${page.hero.cutout.src}`,
          width: page.hero.cutout.width,
          height: page.hero.cutout.height,
          caption: page.hero.cutout.alt,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.label,
          item: `${SITE_URL}${c.href === '/' ? '' : c.href}`,
        })),
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `Growth systems for ${industry.stem.toLowerCase()} businesses`,
        serviceType: `${industry.stem} business marketing, CRM and automation`,
        description: page.metaDescription,
        url,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'United States' },
        audience: { '@type': 'BusinessAudience', name: `${industry.stem} business owners` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${industry.name} growth services`,
          itemListElement: page.capabilities.items.map((c) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: c.title, description: c.body, url: `${SITE_URL}${c.href}` },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        isPartOf: { '@id': `${url}#webpage` },
        mainEntity: page.faq.items.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

export default async function IndustryPage({ params }: Props) {
  const industry = getIndustry((await params).industry);
  if (!industry) notFound();
  const page = getIndustryPage(industry.slug);

  if (!page) {
    return (
      <PlaceholderPage
        eyebrow="Industries"
        title={industry.name}
        crumbs={[{ label: 'Industries', href: '/industries' }]}
        childLinks={INDUSTRY_SERVICES.map((s) => ({
          label: s.keyword(industry.stem),
          href: `/industries/${industry.slug}/${s.slug}`,
        }))}
      />
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(industry, page)).replace(/</g, '\\u003c') }}
      />
      <Navbar />
      <IndustryRoot>
        <IndustryHero hero={page.hero} crumbs={crumbsFor(industry)} />
        <IndustryIntro intro={page.intro} tone={page.proof || page.pastClients ? 'dark' : 'light'} />
        {page.proof && <IndustryProof proof={page.proof} />}
        {page.pastClients && <IndustryClients clients={page.pastClients} />}
        <IndustryCapabilities capabilities={page.capabilities} />
        <IndustryProcess process={page.process ?? DEFAULT_PROCESS} />
        <IndustryFaq faq={page.faq} />
        <IndustryClose heading={page.close.heading} />
      </IndustryRoot>
      <Footer />
    </>
  );
}
