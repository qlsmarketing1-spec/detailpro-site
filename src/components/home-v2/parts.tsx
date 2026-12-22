import Link from 'next/link';
import type { ReactNode } from 'react';

/** Text link with a drawn underline and a nudging arrow (one link look for the page). */
export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="hv2-link">
      {children}
      <span className="hv2-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

/** Primary button: Apply to become a partner (or a card-specific label). */
export function ApplyButton({ href = '/apply', children = 'Apply to become a partner' }: { href?: string; children?: ReactNode }) {
  return (
    <Link href={href} className="hv2-btn hv2-btn--primary btn-brand">
      {children}
    </Link>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

/**
 * The call card. The hero chip (size "sm") and the machine's 9:00 PM card (size "lg")
 * are the same component, so the ring-once motion rhymes between them.
 * Default render is the settled "Answered · Job booked" state (reduced motion, no-JS).
 */
export function CallCard({ size = 'sm', srText, children }: { size?: 'sm' | 'lg'; srText?: string; children?: ReactNode }) {
  return (
    <div className={`hv2-call ${size === 'lg' ? 'hv2-call--lg' : ''}`}>
      {srText ? <span className="hv2-sr">{srText}</span> : null}
      <span className="hv2-call__icon" aria-hidden="true">
        <PhoneIcon />
        <span className="hv2-call__pulse" />
      </span>
      <span className="hv2-call__states" aria-hidden={srText ? 'true' : undefined}>
        <span className="hv2-call__state hv2-call__state--in">
          <span className="hv2-dot" />
          Incoming call · 9:00 PM
        </span>
        <span className="hv2-call__state hv2-call__state--ok">
          <span className="hv2-dot" />
          Answered · Job booked
        </span>
      </span>
      {children}
    </div>
  );
}

/** Five-node loop ring. Arc length follows the CSS var --arc (0 to 1; defaults to closed). */
const R = 88;
const NODES = [0, 1, 2, 3, 4].map((i) => {
  const a = (-90 + i * 72) * (Math.PI / 180);
  return { x: 100 + R * Math.cos(a), y: 100 + R * Math.sin(a) };
});

export function LoopRing({ litNodes = 5, nodeRefPrefix }: { litNodes?: number; nodeRefPrefix?: string }) {
  return (
    <svg className="hv2-ring" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle className="hv2-ring__track" cx="100" cy="100" r={R} />
      <circle className="hv2-ring__arc" cx="100" cy="100" r={R} transform="rotate(-90 100 100)" />
      {NODES.map((n, i) => (
        <circle
          key={i}
          className={`hv2-ring__node${i < litNodes ? ' is-on' : ''}`}
          data-node={nodeRefPrefix ? i : undefined}
          cx={n.x}
          cy={n.y}
          r="6"
        />
      ))}
    </svg>
  );
}
