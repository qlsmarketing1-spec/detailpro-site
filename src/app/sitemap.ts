import { MetadataRoute } from 'next';
import { fetchBlogPosts } from '@/lib/contentful';
import {
  ACCELERATOR,
  INDUSTRIES,
  INDUSTRIES_INDEX,
  INDUSTRY_SERVICES,
  LIVE_INDUSTRY_SERVICE_PAGES,
  TECHNOLOGY,
  TECHNOLOGY_INDEX,
} from '@/data/site-map';
import { getIndustryPage } from '@/data/industry-pages';

export const revalidate = 3600;

const BASE = 'https://www.detailpro.tech';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await fetchBlogPosts();

  const blogPosts = posts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.publishDate),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Keyword-mapped pages join the sitemap only once they are marked live in src/data/site-map.ts.
  const mapped: { path: string; live: boolean; priority: number; updated?: string }[] = [
    { path: '/accelerator', live: ACCELERATOR.live, priority: 0.9 },
    { path: '/technology', live: TECHNOLOGY_INDEX.live, priority: 0.7 },
    ...TECHNOLOGY.map((t) => ({ path: `/technology/${t.slug}`, live: t.live, priority: 0.8 })),
    { path: '/industries', live: INDUSTRIES_INDEX.live, priority: 0.7 },
    ...INDUSTRIES.map((i) => ({ path: `/industries/${i.slug}`, live: i.live, priority: 0.8, updated: getIndustryPage(i.slug)?.updated })),
    ...INDUSTRIES.flatMap((i) =>
      INDUSTRY_SERVICES.map((s) => ({
        path: `/industries/${i.slug}/${s.slug}`,
        live: !!LIVE_INDUSTRY_SERVICE_PAGES[`${i.slug}/${s.slug}`],
        priority: 0.7,
      })),
    ),
  ];
  const mappedPages = mapped
    .filter((p) => p.live)
    .map((p) => ({ url: `${BASE}${p.path}`, lastModified: new Date(p.updated ?? '2026-12-16'), changeFrequency: 'monthly' as const, priority: p.priority }));

  return [
    { url: BASE, lastModified: new Date('2026-09-29'), changeFrequency: 'monthly' as const, priority: 1.0 },
    { url: `${BASE}/apply`, lastModified: new Date('2026-09-29'), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${BASE}/system`, lastModified: new Date('2026-09-29'), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/about`, lastModified: new Date('2026-09-29'), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/case-studies`, lastModified: new Date('2026-09-29'), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE}/companies`, lastModified: new Date('2026-09-29'), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${BASE}/blog`, lastModified: new Date('2026-09-29'), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${BASE}/terms`, lastModified: new Date('2026-09-29'), changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${BASE}/privacy`, lastModified: new Date('2026-09-29'), changeFrequency: 'yearly' as const, priority: 0.3 },
    ...mappedPages,
    ...blogPosts,
  ];
}
