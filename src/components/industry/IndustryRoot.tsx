'use client';
import { useEffect, useState, type ReactNode } from 'react';

/**
 * <main> for the industry template. Scroll choreography only switches on when JS runs
 * and the visitor has not asked for reduced motion; without data-motion every section
 * renders its static, complete layout.
 */
export default function IndustryRoot({ children }: { children: ReactNode }) {
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotion(!mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <main className="ind" data-motion={motion ? '' : undefined}>
      {children}
    </main>
  );
}
