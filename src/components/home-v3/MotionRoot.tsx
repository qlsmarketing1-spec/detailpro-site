'use client';
import { useEffect, useState, type ReactNode } from 'react';

/**
 * The homepage <main>. Scroll choreography (sticky stages, progress-driven transforms)
 * only switches on when JS runs and the visitor has not asked for reduced motion.
 * Without data-motion every section renders its static, complete layout.
 */
export default function MotionRoot({ children }: { children: ReactNode }) {
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotion(!mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <main className="hv3" data-motion={motion ? '' : undefined}>
      {children}
    </main>
  );
}
