'use client';
import { useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSectionProgress } from '@/components/home-v3/useSectionProgress';
import IndustryCtas from '@/components/industry/IndustryCtas';
import type { IndustryPageContent } from '@/data/industry-pages';

/**
 * Act 1: layered hero. Planes, back to front: blurred shop plate, scrim, copy,
 * technician cutout, ground. Each moves at its own rate off one --p.
 */
export type Crumb = { label: string; href: string };

export default function IndustryHero({ hero, crumbs }: { hero: IndustryPageContent['hero']; crumbs: Crumb[] }) {
  const ref = useRef<HTMLElement>(null);
  useSectionProgress(ref, 'pin');
  const ar = hero.cutout.width / hero.cutout.height;

  return (
    <section ref={ref} className="ind-hero" aria-labelledby="ind-hero-h">
      <div className="ind-hero__stage">
        <div className="ind-hero__plate" aria-hidden="true">
          <Image src={hero.plate} alt="" fill preload sizes="100vw" />
        </div>
        <div className="ind-hero__scrim" aria-hidden="true" />

        <div className="ind-hero__copy">
          <nav aria-label="Breadcrumb" className="ind-crumbs">
            <ol>
              {crumbs.map((c, i) => (
                <li key={c.href}>
                  {i < crumbs.length - 1 ? (
                    <Link href={c.href}>{c.label}</Link>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 id="ind-hero-h" className="ind-hero__h">
            {hero.h1}
          </h1>
          <p className="ind-hero__sub">{hero.sub}</p>
          <IndustryCtas />
        </div>

        <div
          className={ar > 1.3 ? 'ind-hero__subject ind-hero__subject--wide' : 'ind-hero__subject'}
          style={{ '--ar': ar } as CSSProperties}
        >
          <Image
            src={hero.cutout.src}
            alt={hero.cutout.alt}
            width={hero.cutout.width}
            height={hero.cutout.height}
            preload
            sizes="(min-width: 768px) 55vw, 80vw"
          />
        </div>

        <div className="ind-hero__ground" aria-hidden="true" />
      </div>
    </section>
  );
}
