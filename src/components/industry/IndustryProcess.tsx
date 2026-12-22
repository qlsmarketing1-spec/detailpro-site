'use client';
import { useRef, type CSSProperties } from 'react';
import { useSectionProgress } from '@/components/home-v3/useSectionProgress';
import type { ProcessContent } from '@/data/industry-pages';

/** Act 4: how it works. A rule draws across the steps as the section passes; each number lights when reached. */
export default function IndustryProcess({ process }: { process: ProcessContent }) {
  const ref = useRef<HTMLElement>(null);
  useSectionProgress(ref, 'pass');
  const last = Math.max(1, process.steps.length - 1);

  return (
    <section ref={ref} className="ind-process" aria-labelledby="ind-process-h">
      <div className="ind-wrap">
        <h2 id="ind-process-h" className="ind-h2 ind-process__h">
          {process.heading}
        </h2>
        <div className="ind-steps" style={{ '--last': last, '--n': process.steps.length } as CSSProperties}>
          <span className="ind-steps__rule" aria-hidden="true">
            <span className="ind-steps__fill" />
          </span>
          <ol className="ind-steps__list">
          {process.steps.map((s, i) => (
            <li key={s.title} className="ind-step" style={{ '--i': i } as CSSProperties}>
              <span className="ind-step__n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="ind-step__t">{s.title}</h3>
              <p className="ind-step__b">{s.body}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
