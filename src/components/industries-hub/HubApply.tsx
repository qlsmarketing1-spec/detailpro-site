'use client';
import { CALENDLY_URL, openCalendly } from '@/lib/calendly';
import { CTAS } from '@/data/industry-pages';

/** The page's one main action: a real link to Calendly that opens the popup once the widget has loaded. */
export default function HubApply({ location, big = false }: { location: string; big?: boolean }) {
  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener"
      className={`hub-btn hub-btn--solid${big ? ' hub-btn--xl' : ''}`}
      onClick={(e) => {
        if (openCalendly()) e.preventDefault();
        (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'calendly_open', { location });
      }}
    >
      {CTAS.apply.label}
    </a>
  );
}
