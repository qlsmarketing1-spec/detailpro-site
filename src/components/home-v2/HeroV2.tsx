import Image from 'next/image';
import Link from 'next/link';
import { ApplyButton, CallCard } from './parts';

const enter = (i: number) => ({ 'data-hv2-enter': '', style: { '--i': i } as React.CSSProperties });

/** Section 1 (light): the driveway stack. Headline locked by the owner. */
export default function HeroV2() {
  return (
    <section className="hv2-hero" aria-labelledby="hv2-hero-h" data-enter>
      <div className="wrap hv2-wrap">
        <div className="hv2-split">
          <div className="hv2-hero__copy">
            <p className="hv2-hero__eyebrow" {...enter(0)}>
              What YC did for startups, we&rsquo;re doing for local service businesses.
            </p>
            <h1 id="hv2-hero-h" className="hv2-display">
              Building the next generation of local service businesses.
            </h1>
            <p className="hv2-hero__sub hv2-lede" {...enter(1)}>
              We build and run the whole system behind your business: ads, every call answered, jobs booked, customers back.
            </p>
            <div {...enter(2)}>
              <div className="hv2-hero__ctas">
                <ApplyButton />
                <Link href="/apply" className="hv2-btn hv2-btn--ghost">
                  Take the quiz
                </Link>
              </div>
              <p className="hv2-hero__helper" style={{ marginTop: 12 }}>
                Takes 2 minutes. A real person reads every application.
              </p>
            </div>
            <p className="hv2-hero__support" {...enter(3)}>
              You keep 100% of your business. No equity. One partner per trade in each market.
            </p>
          </div>

          <div className="hv2-stack">
            <div className="hv2-pos hv2-pos--back hv2-par-1">
              <div className="hv2-plane hv2-plane--back">
              <Image
                src="/images/clients/shine-squad/shine-squad-shop-banner-behind-white-tesla-suv.webp"
                alt="Shine Squad banner behind a white Tesla SUV at a detailing shop"
                fill
                sizes="(min-width: 768px) 290px, 1px"
              />
              </div>
            </div>
            <div className="hv2-pos hv2-pos--mid hv2-par-2">
              <div className="hv2-plane hv2-plane--mid">
              <Image
                src="/images/clients/shine-squad/shine-squad-technicians-detailing-cars-a-frame-sign.webp"
                alt="Shine Squad technicians detailing two cars in a driveway beside a Book Online sign"
                fill
                preload
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 470px, 150vw"
              />
              </div>
            </div>
            <div className="hv2-pos hv2-pos--front hv2-par-3">
              <div className="hv2-plane hv2-plane--front">
              <Image
                src="/images/clients/shine-squad/shine-squad-technician-foam-washing-black-jeep.webp"
                alt="Technician foam washing a black Jeep in a driveway"
                fill
                sizes="(min-width: 1024px) 210px, 34vw"
              />
              </div>
            </div>
            <div className="hv2-pos hv2-pos--chip hv2-par-4">
              <div className="hv2-stack__chip">
                <CallCard srText="Example: a 9 p.m. call, answered and booked." />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
