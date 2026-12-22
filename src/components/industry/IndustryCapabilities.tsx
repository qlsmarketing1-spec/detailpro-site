'use client';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import type { CapabilityIcon, IndustryPageContent } from '@/data/industry-pages';

const ICONS: Record<CapabilityIcon, ReactNode> = {
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  click: (
    <>
      <path d="M14 4.1 12 6" />
      <path d="m5.1 8-2.9-.8" />
      <path d="m6 12-1.9 2" />
      <path d="M7.2 2.2 8 5.1" />
      <path d="M9.04 9.81a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.07.95l-4.2 1.08a1 1 0 0 0-.72.72l-1.08 4.2a.5.5 0 0 1-.95.07z" />
    </>
  ),
  megaphone: (
    <>
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  workflow: (
    <>
      <rect width="8" height="8" x="3" y="3" rx="2" />
      <path d="M7 11v4a2 2 0 0 0 2 2h4" />
      <rect width="8" height="8" x="13" y="13" rx="2" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="M8 17v-3" />
      <path d="M13 17V9" />
      <path d="M18 17V5" />
    </>
  ),
};

/** Act 3: the capability index. Heading holds on the left, rows land on the right, each one a link. */
export default function IndustryCapabilities({ capabilities }: { capabilities: IndustryPageContent['capabilities'] }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (records) =>
        records.forEach((r) => {
          if (r.isIntersecting) {
            (r.target as HTMLElement).dataset.in = '';
            io.unobserve(r.target);
          }
        }),
      { rootMargin: '0px 0px -12% 0px' },
    );
    list.querySelectorAll('li').forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <section className="ind-caps" aria-labelledby="ind-caps-h">
      <div className="ind-wrap ind-caps__grid">
        <h2 id="ind-caps-h" className="ind-h2 ind-caps__h">
          {capabilities.heading}
        </h2>
        <ul ref={listRef} className="ind-caps__list">
          {capabilities.items.map((c, i) => (
            <li key={c.title} className="ind-cap" style={{ '--i': i % 3 } as CSSProperties}>
              <Link href={c.href} className="ind-cap__link">
                <svg
                  className="ind-cap__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONS[c.icon]}
                </svg>
                <span className="ind-cap__body">
                  <span className="ind-cap__title">{c.title}</span>
                  <span className="ind-cap__text">{c.body}</span>
                  <span className="ind-cap__more">
                    Explore capability <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
