import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PlaceholderPage from '@/components/layout/PlaceholderPage';
import {
  INDUSTRIES,
  INDUSTRY_SERVICES,
  LIVE_INDUSTRY_SERVICE_PAGES,
  getIndustry,
  getIndustryService,
  robotsFor,
} from '@/data/site-map';

type Props = { params: Promise<{ industry: string; service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.flatMap((i) => INDUSTRY_SERVICES.map((s) => ({ industry: i.slug, service: s.slug })));
}

async function resolve(params: Props['params']) {
  const p = await params;
  const industry = getIndustry(p.industry);
  const service = getIndustryService(p.service);
  return industry && service ? { industry, service } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await resolve(params);
  if (!page) return {};
  const { industry, service } = page;
  return {
    title: service.keyword(industry.stem),
    alternates: { canonical: `/industries/${industry.slug}/${service.slug}` },
    robots: robotsFor(!!LIVE_INDUSTRY_SERVICE_PAGES[`${industry.slug}/${service.slug}`]),
  };
}

export default async function IndustryServicePage({ params }: Props) {
  const page = await resolve(params);
  if (!page) notFound();
  const { industry, service } = page;
  return (
    <PlaceholderPage
      eyebrow={`${industry.name} · ${service.name}`}
      title={service.keyword(industry.stem)}
      crumbs={[
        { label: 'Industries', href: '/industries' },
        { label: industry.name, href: `/industries/${industry.slug}` },
      ]}
    />
  );
}
