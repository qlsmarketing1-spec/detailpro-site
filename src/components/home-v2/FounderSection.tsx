import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import { ApplyButton, ArrowLink } from './parts';

const STRIP = [
  {
    src: '/images/clients/shine-squad/shine-squad-technicians-detailing-rv-camper-on-ladders.webp',
    alt: 'Shine Squad technicians on ladders detailing an RV camper',
    pos: '50% 50%',
  },
  {
    src: '/images/clients/shine-squad/shine-squad-technician-hand-polishing-black-sedan-in-shop.webp',
    alt: 'Shine Squad technician hand polishing a black sedan in the shop',
    pos: '50% 60%',
  },
  {
    src: '/images/clients/shine-squad/shine-squad-technician-machine-polishing-black-hood-in-shop.webp',
    alt: 'Shine Squad technician machine polishing a black hood in the shop',
    pos: '40% 45%',
  },
];

/* Uniform monochrome logo derivatives (slate, transparent), equal optical height via --lh. */
const LOGOS = [
  { name: 'Reset Auto Detailing', src: '/images/clients/reset-auto-detailing/reset-auto-detailing-logo-mono.webp', w: 295, h: 267, lh: 64 },
  { name: 'Velocity Detailing', src: '/images/clients/velocity-detailing/velocity-detailing-logo-mono.webp', w: 540, h: 98, lh: 30 },
  { name: 'Gallatin Shrimp Co.', src: '/images/clients/gallatin-shrimp-co/gallatin-shrimp-co-logo-mono.webp', w: 498, h: 511, lh: 64 },
  { name: 'Shine Squad', src: '/images/clients/shine-squad/shine-squad-logo-mono.webp', w: 286, h: 216, lh: 54 },
];

/** Section 5 (light): the founder, his first company, and the businesses we work with. */
export default function FounderSection() {
  return (
    <section className="hv2-sec hv2-light" aria-labelledby="hv2-founder-h">
      <div className="wrap hv2-wrap">
        <p className="hv2-sr">Who&rsquo;s behind it</p>
        <div className="hv2-split hv2-split--7">
          <div className="hv2-founder__copy">
            <h2 id="hv2-founder-h" className="hv2-h2">
              The machine was built in a real detailing company first.
            </h2>
            <div className="hv2-founder__body hv2-body hv2-muted">
              <p>
                Brady Schlapkohl started Shine Squad, a detailing company in Minneapolis. Within a year it was one of the largest in
                the city, beating competitors who had seemed untouchable.
              </p>
              <p>His edge was modern systems applied to an old-fashioned industry.</p>
              <p>
                He built the machine for his own company first. Then he built Service Foundry so other owners can start with it.
              </p>
              <p>He also runs a free online platform that teaches local service owners how to scale.</p>
            </div>
            <Reveal delay={200} className="hv2-pull-wrap">
              <p className="hv2-pull">
                They don&rsquo;t outwork you. <span>They out-system you.</span>
              </p>
            </Reveal>
            <div className="hv2-founder__actions">
              <ApplyButton />
              <ArrowLink href="/about">About Brady</ArrowLink>
            </div>
          </div>
          <div className="hv2-founder__media">
            <div className="hv2-portrait">
              <Image
                src="/images/team/brady-schlapkohl-founder-service-foundry.webp"
                alt="Brady Schlapkohl, founder of Service Foundry"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 360px, 72vw"
              />
            </div>
            <p className="hv2-portrait__cap">Brady Schlapkohl, founder.</p>
            <div className="hv2-strip">
              <div className="hv2-strip__row">
                {STRIP.map((p) => (
                  <div key={p.src} className="hv2-strip__tile">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 320px, 92vw" style={{ objectPosition: p.pos }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        <div className="hv2-logos">
          <p className="hv2-logos__label">Businesses we work with</p>
          <div className="hv2-logos__row">
            {LOGOS.map((l) => (
              <Image
                key={l.name}
                src={l.src}
                alt={l.name}
                width={l.w}
                height={l.h}
                sizes="160px"
                style={{ '--lh': `${l.lh}px` } as React.CSSProperties}
              />
            ))}
          </div>
          <ArrowLink href="/companies">Meet the companies</ArrowLink>
        </div>
      </div>
    </section>
  );
}
