import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import { ArrowLink } from './parts';

const LINES = [
  { text: 'They’ll come from hometowns across the country.', strong: true },
  { text: 'From the crews, the trucks, and the owners who answer their own phones.' },
  {
    text: 'Money is moving into local services. The businesses built on systems will capture it. The ones built on the owner won’t.',
  },
  { text: 'You don’t have to invent the next Uber to build a real company.', strong: true },
];

const BAND = [
  {
    src: '/images/services/roofing-contractors-installing-shingles-on-residential-roof.webp',
    alt: 'Roofing contractors installing shingles on a residential roof',
    pos: '50% 85%',
  },
  {
    src: '/images/services/landscaper-shoveling-mulch-beside-branded-work-truck.webp',
    alt: 'Landscaper shoveling mulch beside a branded work truck',
    pos: '50% 50%',
  },
  {
    src: '/images/services/skid-steer-loader-snow-removal-commercial-lot.webp',
    alt: 'Skid steer loader clearing snow from a commercial lot',
    pos: '40% 55%',
  },
];

/** Section 2 (dark): the belief. A quiet manifesto, no numbers. */
export default function BeliefSection() {
  return (
    <section className="hv2-sec hv2-dark" aria-labelledby="hv2-belief-h">
      <div className="wrap hv2-wrap">
        <p className="hv2-sr">Why now</p>
        <div className="hv2-split hv2-split--7">
          <div className="hv2-belief__text">
            <h2 id="hv2-belief-h" className="hv2-h2 hv2-belief__head">
              The next generation of great companies won&rsquo;t only come from Silicon Valley.
            </h2>
            <div className="hv2-belief__lines">
              {LINES.map((l, i) => (
                <Reveal key={i} delay={i * 100}>
                  <p className={`hv2-belief__line${l.strong ? ' hv2-belief__line--strong' : ''}`}>{l.text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={400}>
              <p className="hv2-belief__close">One market. Then another. Then another.</p>
              <div className="hv2-belief__links">
                <ArrowLink href="/companies">Meet the companies</ArrowLink>
              </div>
            </Reveal>
          </div>
          <div className="hv2-band">
            {BAND.map((b, i) => (
              <div key={b.src} className="hv2-band__tile">
                <Image src={b.src} alt={b.alt} fill sizes={i === 0 ? '(min-width: 1024px) 300px, 50vw' : '(min-width: 1024px) 480px, 60vw'} style={{ objectPosition: b.pos }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
