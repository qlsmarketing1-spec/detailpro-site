import type { Metadata } from 'next';
import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { ACCELERATOR, robotsFor } from '@/data/site-map';

export const metadata: Metadata = {
  title: ACCELERATOR.keyword,
  alternates: { canonical: '/accelerator' },
  robots: robotsFor(ACCELERATOR.live),
};

export default function AcceleratorPage() {
  return <PlaceholderPage eyebrow="Accelerator" title={ACCELERATOR.name} />;
}
