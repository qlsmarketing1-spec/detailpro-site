'use client';
import Link from 'next/link';
import { CALENDLY_URL, openCalendly } from '@/lib/calendly';
import { CTAS } from '@/data/industry-pages';

/**
 * The template's button pair. Apply is a real link to Calendly that opens the popup when the
 * widget script has loaded (and the page itself otherwise); the quiz is the lighter step.
 */
export default function IndustryCtas() {
  return (
    <div className="ind-ctas">
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener"
        className="ind-btn ind-btn--solid"
        onClick={(e) => {
          if (openCalendly()) e.preventDefault();
          (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'calendly_open', { location: 'industry_page' });
        }}
      >
        {CTAS.apply.label}
      </a>
      <Link href={CTAS.quiz.href} className="ind-btn ind-btn--ghost">
        {CTAS.quiz.label}
      </Link>
    </div>
  );
}
