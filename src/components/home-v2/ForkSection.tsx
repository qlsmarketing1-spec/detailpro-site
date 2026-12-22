import Image from 'next/image';
import { ApplyButton, ArrowLink } from './parts';

const CARDS = [
  {
    id: 'starting-out',
    label: 'Starting out',
    h: 'Don’t gamble on starting a business. Start with a proven system.',
    p: 'Get the foundation the big players already have, with a mentor beside you from day one. Build a real company, not another job.',
    cta: 'Apply as a new owner',
    href: '/apply',
    img: '/images/clients/shine-squad/shine-squad-detailing-crew-team-photo.webp',
    alt: 'Shine Squad detailing crew of four standing at an open SUV hatch',
    pos: '50% 40%',
  },
  {
    id: 'already-running',
    label: 'Already running',
    h: 'Build a business that runs, and sells, without you.',
    p: 'You’ve already proven it works. Now make it work without you. We run the office. You run the crews.',
    cta: 'Apply for an audit call',
    href: '/apply/existing',
    img: '/images/services/auto-repair-shop-owner-reviewing-tablet-and-computer.webp',
    alt: 'Auto repair shop owner reviewing a tablet beside his office computer',
    pos: '35% 30%',
  },
];

/** Section 6 (dark): two equal starting lines, then the selectivity band. */
export default function ForkSection() {
  return (
    <section className="hv2-sec hv2-dark" aria-labelledby="hv2-fork-h">
      <div className="wrap hv2-wrap">
        <div className="hv2-fork__head">
          <span className="hv2-eyebrow">Two ways in</span>
          <h2 id="hv2-fork-h" className="hv2-h2" style={{ marginTop: 12 }}>
            Starting out, or already running?
          </h2>
          <p className="hv2-lede hv2-muted" style={{ marginTop: 10 }}>
            Same machine. Different starting line.
          </p>
        </div>

        <nav className="hv2-jump" aria-label="Jump to your starting line">
          {CARDS.map((c) => (
            <a key={c.id} href={`#${c.id}`}>
              {c.label}
            </a>
          ))}
        </nav>

        <div className="hv2-fork__cards">
          {CARDS.map((c) => (
            <article key={c.id} id={c.id} className="hv2-forkcard" aria-labelledby={`${c.id}-h`}>
              <div className="hv2-forkcard__img">
                <Image src={c.img} alt={c.alt} fill sizes="(min-width: 768px) 620px, 92vw" style={{ objectPosition: c.pos }} />
              </div>
              <div className="hv2-forkcard__body">
                <span className="hv2-forkcard__label">{c.label}</span>
                <h3 id={`${c.id}-h`} className="hv2-forkcard__h">
                  {c.h}
                </h3>
                <p className="hv2-forkcard__p">{c.p}</p>
                <div className="hv2-forkcard__cta">
                  <ApplyButton href={c.href}>{c.cta}</ApplyButton>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="hv2-select hv2-split hv2-split--7">
          <h3 className="hv2-select__h">We only take owners we believe will succeed.</h3>
          <div>
            <p className="hv2-select__p">We take one partner per trade in each market. If we don&rsquo;t think it&rsquo;s a fit, we&rsquo;ll tell you.</p>
            <p className="hv2-select__r">You keep 100% of your business. No equity.</p>
            <ArrowLink href="/system">See how it works</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
