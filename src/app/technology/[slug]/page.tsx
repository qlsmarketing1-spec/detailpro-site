import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { TECHNOLOGY, getTechnology, robotsFor } from '@/data/site-map';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return TECHNOLOGY.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getTechnology((await params).slug);
  if (!page) return {};
  return {
    title: page.keyword,
    alternates: { canonical: `/technology/${page.slug}` },
    robots: robotsFor(page.live),
  };
}

export default async function TechnologyDetailPage({ params }: Props) {
  const page = getTechnology((await params).slug);
  if (!page) notFound();
  return (
    <PlaceholderPage
      eyebrow="Technology"
      title={page.keyword}
      crumbs={[{ label: 'Technology', href: '/technology' }]}
    />
  );
}
