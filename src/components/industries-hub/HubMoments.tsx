'use client';
import { useEffect } from 'react';

type MomentsModule = { mount: (el: Element) => Promise<unknown> };

/**
 * Mounts the page's two scroll moments (word-highlight, picture-develops) from the
 * plain-file kit in /public/assets/moments. Mounting by element, not mountAll, so a
 * client-side visit back to /industries mounts the fresh sections again.
 * Without script, or under reduced motion, every section is already complete.
 */
export default function HubMoments() {
  useEffect(() => {
    let cancelled = false;
    (window as Window & { __momentsManual?: boolean }).__momentsManual = true;
    const src = '/assets/moments/moments.js';
    import(/* webpackIgnore: true */ /* turbopackIgnore: true */ src)
      .then((m: MomentsModule) => {
        if (cancelled) return;
        document.querySelectorAll('.hub [data-moment]').forEach((el) => void m.mount(el));
      })
      .catch(() => {
        document.querySelectorAll('.hub [data-moment]').forEach((el) => el.classList.add('mo-safe'));
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
