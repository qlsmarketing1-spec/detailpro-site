'use client';
import { useEffect, useRef, useState } from 'react';
import type { IndustryPageContent } from '@/data/industry-pages';

type Proof = NonNullable<IndustryPageContent['proof']>;

const NAV = 64;
const COLS = 40;
const FRESH = 36; // the most recent cells flash cornflower before settling
const C_EMPTY = 'rgba(15, 23, 42, 0.07)';
const C_FILLED = '#3867c8';
const C_FRESH = '#6495ed';

/** Fill order: roughly left to right like a calendar filling up, scattered within each stretch. */
function fillOrder(total: number, rows: number) {
  const keys = Array.from({ length: total }, (_, i) => {
    const col = Math.floor(i / rows);
    const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
    return { i, k: col + (x - Math.floor(x)) * 9 };
  });
  keys.sort((a, b) => a.k - b.k);
  const rank = new Array<number>(total);
  keys.forEach((e, r) => (rank[e.i] = r));
  return rank;
}

/** Board progress: 0 when the pinned stage locks under the nav, 1 a little before it releases. */
function boardProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const travel = r.height - (window.innerHeight - NAV);
  const p = travel > 0 ? (NAV - r.top) / travel : 1;
  return Math.min(1, Math.max(0, (p - 0.04) / 0.72));
}

/**
 * Act 2, the peak and the signature move: the booking board. One cell per booked job,
 * filled under the visitor's scroll while the counter climbs to the real total.
 */
export default function IndustryProof({ proof }: { proof: Proof }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(proof.jobsBooked);
  const [done, setDone] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const total = proof.jobsBooked;
    const rows = Math.ceil(total / COLS);
    const rank = fillOrder(total, rows);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let filled = reduced ? total : -1;
    let raf = 0;

    const draw = (n: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const pitchX = w / COLS;
      const pitchY = h / rows;
      const gap = Math.max(1.5, Math.min(pitchX, pitchY) * 0.22);
      const cw = pitchX - gap;
      const ch = pitchY - gap;
      for (let i = 0; i < total; i++) {
        const col = Math.floor(i / rows);
        const row = i % rows;
        const r = rank[i];
        ctx.fillStyle = r >= n ? C_EMPTY : r >= n - FRESH && n < total ? C_FRESH : C_FILLED;
        ctx.beginPath();
        ctx.roundRect(col * pitchX + gap / 2, row * pitchY + gap / 2, cw, ch, Math.min(cw, ch) * 0.22);
        ctx.fill();
      }
    };

    const update = (force = false) => {
      raf = 0;
      const n = reduced ? total : Math.round(boardProgress(section) * total);
      if (n === filled && !force) return;
      filled = n;
      draw(n);
      setCount(n);
      setDone(n >= total);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(() => update());
    };

    update(true);
    const ro = new ResizeObserver(() => update(true));
    ro.observe(canvas);
    if (!reduced) window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [proof.jobsBooked]);

  return (
    <section
      ref={sectionRef}
      className="ind-proof"
      data-done={done ? '' : undefined}
      aria-labelledby="ind-proof-h"
    >
      <div className="ind-proof__stage">
        <div className="ind-wrap ind-proof__grid">
          <div className="ind-proof__copy">
            <h2 id="ind-proof-h" className="ind-h2">
              {proof.heading}
            </h2>
            <dl className="ind-proof__stats">
              <div className="ind-stat">
                <dt className="ind-stat__label">{proof.jobsLabel}</dt>
                <dd className="ind-stat__value">
                  <span className="ind-sr">{proof.jobsBooked.toLocaleString('en-US')}+</span>
                  <span aria-hidden="true">
                    {count.toLocaleString('en-US')}
                    <span className="ind-stat__plus">+</span>
                  </span>
                </dd>
              </div>
              <div className="ind-stat ind-stat--late">
                <dt className="ind-stat__label">{proof.companiesLabel}</dt>
                <dd className="ind-stat__value">{proof.companies}</dd>
              </div>
            </dl>
          </div>
          <figure className="ind-board">
            <canvas ref={canvasRef} className="ind-board__canvas" aria-hidden="true" />
            <figcaption className="ind-board__cap">Each square is one booked detailing job.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
