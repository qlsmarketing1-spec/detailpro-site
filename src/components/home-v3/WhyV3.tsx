'use client';
import { useRef, type CSSProperties } from 'react';
import { useSectionProgress } from './useSectionProgress';

const LINES: { text: string; at: number }[] = [
  { text: 'Companies built around a system', at: 0.1 },
  { text: 'make more money,', at: 0.25 },
  { text: 'have higher profit margins,', at: 0.4 },
  { text: 'and sell for way more.', at: 0.55 },
];

const TICKS = [1, 2, 3, 4, 5];

/**
 * Section 3, the peak. A pinned sentence that builds line by line, then the stalled bar:
 * scroll drives both sale-multiple bars on one 0 to 5x scale. Owner-run stops at 1.5x
 * (range band to 2.5x); systemized keeps growing to 3.5x (range band to 5x).
 */
export default function WhyV3() {
  const ref = useRef<HTMLElement>(null);
  useSectionProgress(ref, 'pin');

  return (
    <section ref={ref} className="hv3-why" aria-labelledby="hv3-why-h">
      <div className="hv3-why__stage">
        <div className="hv3-wrap hv3-why__grid">
          <div className="hv3-why__copy">
            <h2 id="hv3-why-h" className="hv3-q hv3-why__q">
              Why?
            </h2>
            <p className="hv3-why__sentence">
              {LINES.map((l) => (
                <span key={l.text} className="hv3-why__l" style={{ '--a': l.at } as CSSProperties}>
                  {l.text}{' '}
                </span>
              ))}
            </p>
          </div>

          <figure className="hv3-chart">
            <div
              className="hv3-chart__plot"
              role="img"
              aria-label="Typical sale multiples of earnings: owner-run companies 1.5 to 2.5x, systemized companies 3.5 to 5x."
            >
              <div className="hv3-chart__grid" aria-hidden="true">
                {TICKS.map((t) => (
                  <span key={t} className="hv3-chart__tick" style={{ '--t': t } as CSSProperties}>
                    <span className="hv3-chart__ticklabel">{t}x</span>
                  </span>
                ))}
              </div>

              <div className="hv3-chart__row hv3-chart__row--owner" aria-hidden="true">
                <div className="hv3-chart__labels">
                  <span className="hv3-chart__name">Owner-run</span>
                  <span className="hv3-chart__value">1.5 to 2.5x</span>
                </div>
                <div className="hv3-chart__track">
                  <span className="hv3-chart__solid" />
                  <span className="hv3-chart__band" />
                </div>
              </div>

              <div className="hv3-chart__row hv3-chart__row--sys" aria-hidden="true">
                <div className="hv3-chart__labels">
                  <span className="hv3-chart__name">Systemized</span>
                  <span className="hv3-chart__value">3.5 to 5x</span>
                </div>
                <div className="hv3-chart__track">
                  <span className="hv3-chart__solid" />
                  <span className="hv3-chart__band" />
                </div>
              </div>
            </div>
            <figcaption className="hv3-chart__cap">
              Typical sale multiples of earnings. Source: CT Acquisitions.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
