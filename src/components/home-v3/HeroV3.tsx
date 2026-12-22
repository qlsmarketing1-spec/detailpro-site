'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSectionProgress } from './useSectionProgress';

/** Section 1: layered hero. Background, headline, contractor photo (feathered edges), ground gradient. Headline locked by the owner. */
export default function HeroV3() {
  const ref = useRef<HTMLElement>(null);
  useSectionProgress(ref, 'pin');

  return (
    <section ref={ref} className="hv3-hero" aria-labelledby="hv3-hero-h">
      <div className="hv3-hero__stage">
        <div className="hv3-hero__bg">
          <Image
            src="/images/heroes/shine-squad-driveway-blurred-hero-background.webp"
            alt=""
            fill
            preload
            sizes="100vw"
          />
        </div>
        <h1 id="hv3-hero-h" className="hv3-hero__h">
          Building the next generation of local service businesses.
        </h1>
        <div className="hv3-hero__crew">
          <Image
            src="/images/heroes/contractor-crossed-arms-work-trucks-golden-hour-hero.webp"
            alt="Contractor with arms crossed in front of a fleet of work trucks and a van outside a shop at golden hour"
            width={1832}
            height={859}
            preload
            sizes="(min-width: 768px) 92vw, 230vw"
          />
        </div>
        <div className="hv3-hero__ground" aria-hidden="true" />
        <div className="hv3-hero__ctas">
          <Link href="/apply" className="hv3-btn hv3-btn--solid">
            Apply
          </Link>
          <Link href="/apply" className="hv3-btn hv3-btn--ghost">
            Take the quiz
          </Link>
        </div>
      </div>
    </section>
  );
}
