import type { Metadata } from 'next';
import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { TECHNOLOGY, TECHNOLOGY_INDEX, robotsFor } from '@/data/site-map';

export const metadata: Metadata = {
  title: TECHNOLOGY_INDEX.keyword,
  alternates: { canonical: '/technology' },
  robots: robotsFor(TECHNOLOGY_INDEX.live),
};

export default function TechnologyPage() {
  return (
    <PlaceholderPage
      title={TECHNOLOGY_INDEX.name}
      childLinks={TECHNOLOGY.map((t) => ({ label: t.keyword, href: `/technology/${t.slug}` }))}
    />
  );
}
