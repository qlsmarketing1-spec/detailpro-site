'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { useSectionProgress } from './useSectionProgress';

/** Section 6: the close. Rises into place and holds until the footer pushes it up. */
export default function ApplyV3() {
  const ref = useRef<HTMLElement>(null);
  useSectionProgress(ref, 'pass');

  return (
    <section ref={ref} className="hv3-apply" aria-labelledby="hv3-apply-h">
      <div className="hv3-apply__stage">
        <div className="hv3-wrap hv3-apply__inner">
          <h2 id="hv3-apply-h" className="hv3-apply__h">
            One partner per trade per market.
          </h2>
          <div className="hv3-apply__ctas">
            <Link href="/apply" className="hv3-btn hv3-btn--solid">
              Apply
            </Link>
            <Link href="/apply" className="hv3-btn hv3-btn--ghost">
              Take the quiz
            </Link>
          </div>
          <p className="hv3-apply__note">Takes 2 minutes.</p>
        </div>
      </div>
    </section>
  );
}
