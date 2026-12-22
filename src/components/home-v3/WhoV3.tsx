'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSectionProgress } from './useSectionProgress';

const PANELS = [
  {
    key: 'established',
    who: 'Established owners',
    line: 'Get ready to sell.',
    href: '/apply/existing',
    aria: 'Apply as an established owner',
    src: '/images/services/auto-repair-shop-owner-reviewing-tablet-and-computer.webp',
    alt: 'Auto repair shop owner reviewing a tablet beside his office computer',
  },
  {
    key: 'newer',
    who: 'Newer owners',
    line: 'Build to scale.',
    href: '/apply',
    aria: 'Apply as a newer owner',
    src: '/images/services/landscaper-shoveling-mulch-beside-branded-work-truck.webp',
    alt: 'Landscaper shoveling mulch beside a branded landscaping truck on a residential job site',
  },
];

/** Section 4: two photo panels. The hovered or focused side widens. */
export default function WhoV3() {
  const ref = useRef<HTMLElement>(null);
  useSectionProgress(ref, 'pass');

  return (
    <section ref={ref} className="hv3-who" aria-label="Who it's for">
      {PANELS.map((p) => (
        <article key={p.key} className={`hv3-panel hv3-panel--${p.key}`} aria-labelledby={`hv3-who-${p.key}`}>
          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 62vw, 100vw" className="hv3-panel__img" />
          <div className="hv3-panel__scrim" aria-hidden="true" />
          <div className="hv3-panel__body">
            <h2 id={`hv3-who-${p.key}`} className="hv3-panel__who">
              {p.who}
            </h2>
            <p className="hv3-panel__line">{p.line}</p>
            <Link href={p.href} className="hv3-btn hv3-btn--solid" aria-label={p.aria}>
              Apply
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
