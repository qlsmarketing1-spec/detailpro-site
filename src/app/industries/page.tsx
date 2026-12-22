import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HubApply from '@/components/industries-hub/HubApply';
import HubMoments from '@/components/industries-hub/HubMoments';
import { INDUSTRIES, INDUSTRIES_INDEX, robotsFor } from '@/data/site-map';
import '@/components/industries-hub/hub.css';

export const metadata: Metadata = {
  title: INDUSTRIES_INDEX.keyword,
  description:
    'Ads, websites, call answering, CRM and automation built for local service businesses. Pick your industry to see how Service Foundry builds the system.',
  alternates: { canonical: '/industries' },
  robots: robotsFor(INDUSTRIES_INDEX.live),
  other: { 'page-type': 'service', 'site-kind': 'other' },
};

/*
  Kind: service. Deal (tasteskill 2.5): hero split (photograph right), moments word-highlight
  (#loop) and picture-develops film (#build), close-type, dark-band rhythm, buttons solid.
  Palette: the site's own cornflower brand (ice ground, midnight ink, signal blue accent).
  Nav and footer stay the site's shared components.
*/

/** One transparent cutout per trade, shown in the trade grid. */
const TRADE_IMG: Record<string, { file: string; width: number; height: number; alt: string }> = {
  'car-detailing': { file: 'car-detailing-wet-black-car-headlight-cutout', width: 1328, height: 1400, alt: 'Wet black car headlight and grille during a car detailing rinse' },
  'ceramic-coating': { file: 'ceramic-coating-dual-action-polisher-red-car-paint-cutout', width: 1415, height: 1377, alt: 'Dual-action polisher on red car paint before a ceramic coating' },
  ppf: { file: 'ppf-installer-squeegee-paint-protection-film-car-hood-cutout', width: 1600, height: 618, alt: 'Installer squeegeeing paint protection film onto a car hood' },
  'window-tint': { file: 'window-tint-black-hatchback-tinted-rear-windows-cutout', width: 1600, height: 1278, alt: 'Black hatchback with tinted rear windows' },
  'pressure-washing': { file: 'pressure-washing-technician-rain-jacket-house-siding-cutout', width: 1186, height: 1400, alt: 'Pressure washing technician in a rain jacket cleaning house siding' },
  'window-cleaning': { file: 'window-cleaning-technician-squeegee-glass-door-cutout', width: 1021, height: 1400, alt: 'Window cleaning technician using a squeegee on a glass door' },
  'residential-cleaning': { file: 'residential-cleaning-yellow-gloves-sponge-spray-bottle-cutout', width: 1600, height: 1301, alt: 'House cleaner in yellow gloves holding a sponge and spray bottle' },
  landscaping: { file: 'landscaping-hands-hedge-shears-trimming-cutout', width: 1600, height: 548, alt: 'Landscaper trimming with hedge shears' },
  plumbing: { file: 'plumbing-hands-wrench-tightening-pipe-fitting-cutout', width: 1596, height: 1400, alt: 'Plumber tightening a pipe fitting with a wrench' },
  hvac: { file: 'hvac-technician-inspecting-outdoor-ac-condenser-cutout', width: 1600, height: 771, alt: 'HVAC technician inspecting an outdoor AC condenser' },
  roofing: { file: 'roofing-roofer-nail-gun-asphalt-shingles-cutout', width: 1141, height: 1356, alt: 'Roofer with a nail gun installing asphalt shingles' },
  'pest-control': { file: 'pest-control-technician-fogging-yard-cutout', width: 589, height: 1208, alt: 'Pest control technician fogging a yard' },
  'garage-door-repair': { file: 'garage-door-white-residential-garage-cutout', width: 1600, height: 843, alt: 'White residential garage door' },
  'appliance-repair': { file: 'appliance-repair-technician-hands-appliance-motor-cutout', width: 740, height: 1400, alt: 'Appliance repair technician holding an appliance motor' },
  fencing: { file: 'fencing-contractor-hammer-tool-belt-wood-fence-cutout', width: 1295, height: 1400, alt: 'Fencing contractor with a hammer and tool belt' },
  painting: { file: 'painting-house-painter-roller-white-wall-cutout', width: 1214, height: 1400, alt: 'House painter rolling white paint onto a wall' },
};

const BUILD = [
  { title: 'Runs ads that bring calls', body: 'Google and Meta campaigns aimed at people ready to book in your area.' },
  { title: 'Answers every call', body: 'Calls and texts get a reply, even when you’re on a job.' },
  { title: 'Builds a website that books', body: 'Local searches turn into jobs on your schedule.' },
  { title: 'Brings customers back', body: 'Reminders, review requests and rebooking go out on their own.' },
  { title: 'Shows what makes money', body: 'Reporting ties ad spend to booked jobs.' },
];

const CLIENT_LOGOS = [
  { name: 'Shine Squad', src: '/images/clients/shine-squad/shine-squad-logo-mono.webp', width: 286, height: 216 },
  { name: 'Reset Auto Detailing', src: '/images/clients/reset-auto-detailing/reset-auto-detailing-logo-mono.webp', width: 297, height: 268 },
  { name: 'Velocity Car Detailing', src: '/images/clients/velocity-detailing/velocity-detailing-logo-mono.webp', width: 540, height: 98 },
];

function Arrow() {
  return (
    <svg className="hub-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function IndustriesPage() {
  const trades = INDUSTRIES.map((i) => ({ ...i, img: TRADE_IMG[i.slug] }));
  const groups = [trades.slice(0, 8), trades.slice(8)];

  return (
    <>
      <Navbar />
      <main className="hub">
        {/* 1. Hero: split, the landscaper on the right */}
        <section className="hub-hero" aria-labelledby="hub-h1" data-enter>
          <div className="wrap hub-wrap">
            <div className="hero-text hub-hero__grid">
            <div className="hub-hero__text">
              <h1 id="hub-h1" className="hub-h1">
                Marketing for local service businesses
              </h1>
              <p className="hub-hero__lead">
                Ads, a website that books, every call answered and a CRM that brings customers back. Built for 16
                trades, with one partner per trade in each market.
              </p>
              <div className="hub-ctas">
                <HubApply location="industries_hero" />
                <a href="#trades" className="hub-btn hub-btn--quiet">
                  See every trade
                </a>
              </div>
            </div>
            <div className="hub-hero__media" data-enter-media>
              <Image
                src="/images/services/landscaper-shoveling-mulch-beside-branded-work-truck.webp"
                alt="Landscaper shoveling mulch beside his branded landscaping work truck"
                fill
                priority
                sizes="(min-width: 1024px) 628px, 100vw"
              />
              <div className="hub-hero__float">
                <span className="hub-hero__float-n">1,000+</span>
                <span>detailing jobs booked through the system</span>
              </div>
            </div>
            </div>
          </div>
        </section>

        {/* 2. Statement: word-highlight beside one photograph */}
        <section id="loop" className="hub-sec hub-loop" aria-labelledby="hub-loop-h" data-moment="word-highlight">
          <div className="wrap hub-wrap hub-loop__grid">
            <div className="hub-loop__text">
              <h2 id="hub-loop-h" className="hub-h2">
                One marketing system for every trade
              </h2>
              <p className="mo-wh__text">
                A roofer and a detailer sell different work, but the business runs the same way: ads bring calls, every
                call gets answered, jobs get booked, and <strong>customers come back.</strong>
              </p>
            </div>
            <div className="hub-loop__media">
              <Image
                src="/images/services/skid-steer-loader-snow-removal-commercial-lot.webp"
                alt="Skid steer loader clearing snow from a commercial lot for a landscaping and snow removal crew"
                fill
                sizes="(min-width: 1024px) 1100px, 100vw"
              />
            </div>
          </div>
        </section>

        {/* 3. Trades: all 16 as photo cards, eight a screen */}
        <section id="trades" className="hub-sec hub-trades" aria-labelledby="hub-trades-h">
          <div className="wrap hub-wrap hub-trades__wrap">
            {groups.map((group, g) => (
              <div key={g} className="hub-trades__row">
                {g === 0 && (
                  <div className="hub-head">
                    <h2 id="hub-trades-h" className="hub-h2">
                      16 trades we build for
                    </h2>
                    <p className="hub-lead">
                      Home and auto service trades that win work on the phone and keep it with repeat customers.
                    </p>
                  </div>
                )}
                <ul className="hub-grid">
                  {group.map((t) => (
                    <li key={t.slug}>
                      <Link href={`/industries/${t.slug}`} className="hub-trade">
                        <span className="hub-trade__media">
                          {t.img && (
                            <Image
                              src={`/images/services/${t.img.file}.webp`}
                              alt={t.img.alt}
                              width={t.img.width}
                              height={t.img.height}
                              sizes="(min-width: 1024px) 300px, 50vw"
                            />
                          )}
                        </span>
                        <span className="hub-trade__name">
                          {t.name}
                          <Arrow />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {g === 1 && (
                  <p className="hub-note">
                    Trade not listed?{' '}
                    <Link href="/apply" className="hub-link">
                      Take the quiz
                    </Link>{' '}
                    and tell us what you do.
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 4. What we build: five rows beside a photograph that develops */}
        <section id="build" className="hub-sec hub-build" aria-labelledby="hub-build-h">
          <div className="wrap hub-wrap hub-build__grid">
            <div className="hub-build__text">
              <h2 id="hub-build-h" className="hub-h2">
                What the marketing system includes
              </h2>
              <ol className="hub-rows">
                {BUILD.map((b, n) => (
                  <li key={b.title}>
                    <span className="hub-rows__n">{String(n + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="hub-rows__t">{b.title}</span>
                      <span className="hub-rows__b">{b.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="hub-build__media" data-moment="picture-develops" data-moment-opts='{"look":"film"}'>
              <Image
                src="/images/services/auto-repair-shop-owner-reviewing-tablet-and-computer.webp"
                alt="Shop owner checking booked jobs on a tablet and computer in his service bay"
                width={1600}
                height={1067}
                sizes="(min-width: 1024px) 1100px, 100vw"
              />
            </figure>
          </div>
        </section>

        {/* 5. Proof: dark band, the crew photo on the left */}
        <section id="proof" className="hub-sec hub-proof" aria-labelledby="hub-proof-h">
          <div className="wrap hub-wrap hub-proof__grid">
            <div className="hub-proof__text">
              <h2 id="hub-proof-h" className="hub-h2">
                Proven in Minneapolis car detailing first
              </h2>
              <p className="hub-lead">
                Our founder built one of the largest detailing companies in Minneapolis within a year. That system now
                runs for every trade we take on.
              </p>
              <dl className="hub-figs">
                <div>
                  <dt>Detailing jobs booked</dt>
                  <dd>1,000+</dd>
                </div>
                <div>
                  <dt>Detailing companies through the accelerator</dt>
                  <dd>5</dd>
                </div>
                <div>
                  <dt>Equity taken in your business</dt>
                  <dd>0%</dd>
                </div>
              </dl>
              <ul className="hub-logos" aria-label="Detailing companies we have built with">
                {CLIENT_LOGOS.map((l) => (
                  <li key={l.name}>
                    <Image src={l.src} alt={l.name} width={l.width} height={l.height} sizes="160px" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="hub-proof__media">
              <Image
                src="/images/clients/shine-squad/shine-squad-detailing-crew-team-photo.webp"
                alt="Shine Squad detailing crew standing in front of their work vehicle"
                fill
                sizes="(min-width: 1024px) 500px, 100vw"
              />
            </div>
          </div>
        </section>

        {/* 6. Close: type, with one shop photograph */}
        <section id="close" className="hub-sec hub-close" aria-labelledby="hub-close-h">
          <div className="wrap hub-wrap">
            <div className="hub-close__foot">
              <div className="hub-close__text">
                <h2 id="hub-close-h" className="hub-h2">
                  One partner per trade in each market
                </h2>
                <p className="hub-lead">
                  We never build the same system for the shop down the street. Apply and we’ll tell you if your trade
                  is open in your area.
                </p>
                <div className="hub-ctas">
                  <HubApply location="industries_close" big />
                </div>
              </div>
              <div className="hub-close__media">
                <Image
                  src="/images/clients/shine-squad/shine-squad-technician-hand-polishing-black-sedan-in-shop.webp"
                  alt="Shine Squad technician hand-polishing a black sedan inside the detailing shop"
                  fill
                  sizes="(min-width: 1024px) 628px, 100vw"
                />
              </div>
            </div>
          </div>
        </section>
        <HubMoments />
      </main>
      <Footer />
    </>
  );
}
