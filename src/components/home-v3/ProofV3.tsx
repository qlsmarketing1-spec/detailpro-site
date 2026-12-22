'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useSectionProgress } from './useSectionProgress';

const COMPANIES = [
  {
    name: 'Shine Squad',
    photo: '/images/clients/shine-squad/shine-squad-technicians-detailing-cars-a-frame-sign.webp',
    photoAlt: 'Two Shine Squad technicians detailing a pair of vehicles beside their branded A-frame sign',
    logo: '/images/clients/shine-squad/shine-squad-logo-mono.webp',
    lw: 286,
    lh: 216,
  },
  {
    name: 'Reset Auto Detailing',
    photo: '/images/clients/reset-auto-detailing/reset-auto-detailing-technician-foam-washing-mercedes-suv.webp',
    photoAlt: 'A Reset Auto Detailing technician foam-washing a white Mercedes SUV in a suburban driveway',
    logo: '/images/clients/reset-auto-detailing/reset-auto-detailing-logo-mono.webp',
    lw: 297,
    lh: 268,
  },
  {
    name: 'Velocity Detailing',
    photo: '/images/clients/velocity-detailing/velocity-detailing-technician-detailing-navy-porsche-911-driveway.webp',
    photoAlt: 'A Velocity Car Detailing technician detailing the wheel of a navy Porsche 911 convertible in a driveway',
    logo: '/images/clients/velocity-detailing/velocity-detailing-logo-mono.webp',
    lw: 540,
    lh: 98,
  },
  {
    name: 'Gallatin Shrimp Co.',
    photo: '/images/clients/gallatin-shrimp-co/gallatin-shrimp-co-red-cherry-shrimp-colony-tank.webp',
    photoAlt: 'A planted breeding tank full of red cherry shrimp on mossy driftwood at Gallatin Shrimp Co.',
    logo: '/images/clients/gallatin-shrimp-co/gallatin-shrimp-co-logo-mono.webp',
    lw: 498,
    lh: 511,
  },
];

/** Section 5: the founder (portrait parallax), then the client companies on a sideways rail. */
export default function ProofV3() {
  const founderRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  useSectionProgress(founderRef, 'pass');
  useSectionProgress(railRef, 'pin');

  /* The rail travels exactly the track's overflow, measured, never guessed. */
  useEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!rail || !track) return;
    const set = () => {
      const last = track.lastElementChild as HTMLElement | null;
      if (!last) return;
      const end = last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingRight || '0');
      rail.style.setProperty('--travel', `${Math.max(0, end - track.clientWidth)}px`);
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  return (
    <section className="hv3-proof" aria-labelledby="hv3-proof-h">
      <div ref={founderRef} className="hv3-wrap hv3-founder">
        <div className="hv3-founder__photo">
          <Image
            src="/images/team/brady-schlapkohl-founder-service-foundry.webp"
            alt="Brady Schlapkohl, founder of Service Foundry"
            width={480}
            height={480}
            sizes="(min-width: 768px) 400px, 80vw"
          />
        </div>
        <div className="hv3-founder__text">
          <h2 id="hv3-proof-h" className="hv3-founder__line">
            Brady built Shine Squad into one of the largest detailing companies in Minneapolis within a year.
          </h2>
          <p className="hv3-founder__cap">Brady Schlapkohl, founder</p>
        </div>
      </div>

      <div ref={railRef} className="hv3-rail">
        <div className="hv3-rail__stage">
          <ul ref={trackRef} className="hv3-rail__track">
            {COMPANIES.map((c) => (
              <li key={c.name} className="hv3-card">
                <div className="hv3-card__photo">
                  <Image src={c.photo} alt={c.photoAlt} fill sizes="(min-width: 768px) 34vw, 80vw" />
                </div>
                <Image
                  src={c.logo}
                  alt={`${c.name} logo`}
                  width={c.lw}
                  height={c.lh}
                  className="hv3-card__logo"
                  sizes="220px"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
