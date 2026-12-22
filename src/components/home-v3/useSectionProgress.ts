'use client';
import { useEffect, type RefObject } from 'react';

/**
 * One shared, rAF-throttled scroll driver for every v3 section.
 * Each registered section gets a single CSS custom property, --p (0..1), and all
 * motion is derived from it in home-v3.css. Offscreen sections are not measured.
 *
 *  - 'pin':  progress through a sticky stage that sits under the 64px navbar.
 *            0 when the section top reaches the nav, 1 when the stage releases.
 *  - 'pass': progress of the section passing through the viewport.
 *            0 when its top enters at the bottom, 1 when its bottom leaves at the top.
 */
export type ProgressMode = 'pin' | 'pass';

const NAV = 64;

type Entry = { el: HTMLElement; mode: ProgressMode; visible: boolean; last: number };

const entries = new Set<Entry>();
let raf = 0;
let io: IntersectionObserver | null = null;
let listening = false;

function measure(e: Entry) {
  const r = e.el.getBoundingClientRect();
  const vh = window.innerHeight;
  let p: number;
  if (e.mode === 'pin') {
    const travel = r.height - (vh - NAV);
    p = travel > 0 ? (NAV - r.top) / travel : r.top <= NAV ? 1 : 0;
  } else {
    p = (vh - r.top) / (vh + r.height);
  }
  p = Math.min(1, Math.max(0, p));
  if (Math.abs(p - e.last) > 0.0002) {
    e.last = p;
    e.el.style.setProperty('--p', p.toFixed(4));
  }
}

function frame() {
  raf = 0;
  entries.forEach((e) => {
    if (e.visible) measure(e);
  });
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(frame);
}

function start() {
  if (listening) return;
  listening = true;
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  io = new IntersectionObserver(
    (records) => {
      records.forEach((rec) => {
        entries.forEach((e) => {
          if (e.el === rec.target) {
            e.visible = rec.isIntersecting;
            measure(e); // settle to 0 or 1 on the way out, so a fast flick never strands a mid value
          }
        });
      });
    },
    { rootMargin: '15% 0px 15% 0px' },
  );
  entries.forEach((e) => io!.observe(e.el));
}

function stop() {
  if (!listening || entries.size) return;
  listening = false;
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  io?.disconnect();
  io = null;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

export function useSectionProgress(ref: RefObject<HTMLElement | null>, mode: ProgressMode) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const entry: Entry = { el, mode, visible: true, last: -1 };
    entries.add(entry);
    start();
    io?.observe(el);
    measure(entry);
    return () => {
      io?.unobserve(el);
      entries.delete(entry);
      stop();
    };
  }, [ref, mode]);
}
