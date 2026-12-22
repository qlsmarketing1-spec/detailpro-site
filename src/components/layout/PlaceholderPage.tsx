import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

type Crumb = { label: string; href: string };
type ChildLink = { label: string; href: string; description?: string };

/** Blank shell for keyword-mapped pages that do not have content yet. */
export default function PlaceholderPage({
  eyebrow,
  title,
  crumbs = [],
  intro,
  childLinks = [],
}: {
  eyebrow?: string;
  title: string;
  crumbs?: Crumb[];
  /** Optional lead paragraph under the H1. */
  intro?: string;
  childLinks?: ChildLink[];
}) {
  return (
    <>
      <Navbar />
      <main className="bg-ice-wash min-h-[60vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-24">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-[#64748b]">
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-2">
                  <Link href={c.href} className="hover:text-[#3867c8] transition-colors">{c.label}</Link>
                  <span aria-hidden="true">/</span>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#3867c8] font-semibold mb-4">{eyebrow}</p>
        )}
        <h1 className="font-serif text-4xl md:text-6xl font-medium text-[#0f172a] leading-tight">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#475569]">{intro}</p>}

        {childLinks.length > 0 && (
          <ul className="mt-12 grid gap-3 sm:grid-cols-2">
            {childLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-xl border border-[#dce5f5] bg-white px-5 py-4 text-[#0f172a] font-medium hover:border-[#3867c8] hover:text-[#3867c8] transition-colors"
                >
                  {l.label}
                  {l.description && (
                    <span className="mt-1 block text-sm font-normal leading-relaxed text-[#64748b]">{l.description}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
        </div>
      </main>
      <Footer />
    </>
  );
}
