'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Accelerator', href: '/accelerator' },
  { label: 'Results', href: '/case-studies' },
  { label: 'Industries', href: '/industries' },
  { label: 'Technology', href: '/technology' },
  { label: 'Company', href: '/about' },
];
/** Desktop: three links left of the centred logo; two links plus the Apply button on the right, for symmetry. */
const LEFT = NAV_LINKS.slice(0, 3);
const RIGHT = NAV_LINKS.slice(3);
const DESKTOP_LINK = 'text-[#0f172a] hover:text-[#3867c8] transition-colors text-sm font-medium';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center justify-center h-16">
        {/* Desktop: equal side columns keep the logo exactly centred */}
        <div className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center gap-8 w-full">
          <div className="flex items-center justify-end gap-6">
            {LEFT.map((l) => (
              <Link key={l.href} href={l.href} className={DESKTOP_LINK}>{l.label}</Link>
            ))}
          </div>

          <Link href="/" className="flex items-center">
            <Image
              src="/images/logos/service-foundry-icon.webp"
              alt="Service Foundry"
              width={63}
              height={40}
              priority
            />
          </Link>

          <div className="flex items-center justify-start gap-6">
            {RIGHT.map((l) => (
              <Link key={l.href} href={l.href} className={DESKTOP_LINK}>{l.label}</Link>
            ))}
            <Link
              href="/apply"
              className="bg-[#3867c8] text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-[#2c52a4] transition-colors"
            >
              Apply
            </Link>
          </div>
        </div>

        {/* Mobile: just the logo, centered */}
        <Link href="/" className="md:hidden flex items-center" onClick={() => setMobileOpen(false)}>
          <Image
            src="/images/logos/service-foundry-icon.webp"
            alt="Service Foundry"
            width={63}
            height={40}
            priority
          />
        </Link>

        {/* Right: hamburger (mobile only), pinned to the edge */}
        <div className="md:hidden absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 flex items-center">
          <button
            className="md:hidden text-[#0f172a] p-2.5 -mr-2.5"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-black/10 px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-[#0f172a] text-sm font-medium hover:bg-black/5 rounded-xl transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <div className="border-t border-black/10 my-2" />
          <Link
            href="/apply"
            onClick={() => setMobileOpen(false)}
            className="bg-[#3867c8] text-white text-center font-semibold px-4 py-2.5 rounded-full text-sm hover:bg-[#2c52a4] transition-colors"
          >
            Apply
          </Link>
        </div>
      )}
    </nav>
  );
}
