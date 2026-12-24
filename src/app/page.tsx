import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MotionRoot from '@/components/home-v3/MotionRoot';
import HeroV3 from '@/components/home-v3/HeroV3';
import HowV3 from '@/components/home-v3/HowV3';
import WhyV3 from '@/components/home-v3/WhyV3';
import WhoV3 from '@/components/home-v3/WhoV3';
import ProofV3 from '@/components/home-v3/ProofV3';
import ApplyV3 from '@/components/home-v3/ApplyV3';
import '@/components/home-v3/home-v3.css';

const TITLE = 'Service Foundry | Building the Next Generation of Local Service Businesses';
const DESCRIPTION =
  'Service Foundry builds the next generation of local service businesses, applying the principles behind massive tech companies to local service.';

/* Homepage overrides the layout defaults; OG/Twitter images stay as they are. */
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Service Foundry',
    url: 'https://www.detailpro.tech',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og/default-foundry.jpg', width: 1200, height: 630, alt: 'Service Foundry: building the next generation of local service businesses' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/default-foundry.jpg'],
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <MotionRoot>
        <HeroV3 />
        <HowV3 />
        <WhyV3 />
        <WhoV3 />
        <ProofV3 />
        <ApplyV3 />
      </MotionRoot>
      <Footer />
    </>
  );
}
