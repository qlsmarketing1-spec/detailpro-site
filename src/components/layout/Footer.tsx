'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

const SOCIALS = [
  { label: 'Service Foundry on TikTok', href: 'https://www.tiktok.com/@serviceprogrowth', icon: 'ic:baseline-tiktok' },
  { label: 'Service Foundry on Instagram', href: 'https://www.instagram.com/serviceprogrowth/', icon: 'mdi:instagram' },
  { label: 'Service Foundry on LinkedIn', href: 'https://www.linkedin.com/company/111829166', icon: 'mdi:linkedin' },
  { label: 'Service Foundry on YouTube', href: 'https://www.youtube.com/@DetailProGrowth', icon: 'mdi:youtube' },
];

const EXPLORE_LINKS = [
  { label: 'Accelerator', href: '/accelerator' },
  { label: 'Technology', href: '/technology' },
  { label: 'Industries', href: '/industries' },
];

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Results', href: '/case-studies' },
  { label: 'Companies', href: '/companies' },
];

const RESOURCE_LINKS = [
  { label: 'The System', href: '/system' },
  { label: 'Blog', href: '/blog' },
  { label: 'Apply', href: '/apply' },
];

const LINK_CLASS = 'text-[#64748b] hover:text-[#0f172a] transition-colors text-sm';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-black/10 pt-12 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-x-8 gap-y-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4 items-start">
            <Image
              src="/images/logos/service-foundry-logo.webp"
              alt="Service Foundry – growth systems for local service businesses"
              width={196}
              height={52}
            />
            <a href="mailto:info@detailpro.tech" className={LINK_CLASS}>
              info@detailpro.tech
            </a>
            <div className="flex items-center gap-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-[#64748b] hover:text-[#3867c8] transition-colors"
                >
                  <Icon icon={s.icon} className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <p className="text-[#0f172a] font-semibold text-sm mb-4">Explore</p>
            <ul className="flex flex-col gap-3">
              {EXPLORE_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href} className={LINK_CLASS}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <p className="text-[#0f172a] font-semibold text-sm mb-4">Company</p>
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href} className={LINK_CLASS}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resources">
            <p className="text-[#0f172a] font-semibold text-sm mb-4">Resources</p>
            <ul className="flex flex-col gap-3">
              {RESOURCE_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href} className={LINK_CLASS}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-black/10 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-[#64748b] text-sm">
            © {new Date().getFullYear()} MOTO Technology LLC dba Service Foundry. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/terms" className={LINK_CLASS}>Terms</Link>
            <Link href="/privacy" className={LINK_CLASS}>Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
