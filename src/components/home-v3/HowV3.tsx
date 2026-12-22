'use client';
import { useRef, type CSSProperties } from 'react';
import { useSectionProgress } from './useSectionProgress';

const LINES = ['We stole big tech’s', 'growth handbook', 'and are applying it', 'to local service', 'businesses.'];
const COLORS = ['var(--hv3-signal)', 'var(--hv3-cornflower)', 'var(--hv3-deep)'];

/** Deterministic scatter so server and client render the same offsets. */
function scatter(i: number) {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    x: Math.round((r(1) - 0.5) * 320),
    y: Math.round((r(2) - 0.5) * 220),
    rot: Math.round((r(3) - 0.5) * 70),
  };
}

const BLOCKS = Array.from({ length: 24 }, (_, i) => ({ ...scatter(i), color: COLORS[(i * 7) % 3] }));

/** Section 2: the quiet section. One line, and scattered blocks settling into a grid. */
export default function HowV3() {
  const ref = useRef<HTMLElement>(null);
  useSectionProgress(ref, 'pass');

  return (
    <section ref={ref} className="hv3-how" aria-labelledby="hv3-how-h">
      <div className="hv3-wrap hv3-how__grid">
        <div className="hv3-how__copy">
          <h2 id="hv3-how-h" className="hv3-q">
            How?
          </h2>
          <p className="hv3-how__line">
            {LINES.map((line, i) => (
              <span key={line} className="hv3-how__l" style={{ '--i': i } as CSSProperties}>
                {line}{' '}
              </span>
            ))}
          </p>
        </div>
        <div className="hv3-blocks" aria-hidden="true">
          {BLOCKS.map((b, i) => (
            <span
              key={i}
              className="hv3-block"
              style={
                {
                  '--sx': `${b.x}px`,
                  '--sy': `${b.y}px`,
                  '--sr': `${b.rot}deg`,
                  '--d': (i % 6) * 0.012 + Math.floor(i / 6) * 0.01,
                  background: b.color,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
