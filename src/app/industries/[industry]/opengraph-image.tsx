import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { INDUSTRIES, getIndustry } from '@/data/site-map';
import { getIndustryPage } from '@/data/industry-pages';

/**
 * Per-industry share card, 1200×630, built at build time from the page's own hero
 * (blurred plate + cutout) and H1. Industries without content get a plain branded card.
 */
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Service Foundry: growth systems for local service businesses';

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

const root = process.cwd();

/** Satori can't decode WebP: re-encode as PNG (optionally resized) and inline it. */
async function inline(publicPath: string, width?: number) {
  const buf = await sharp(path.join(root, 'public', publicPath)).resize({ width, withoutEnlargement: true }).png().toBuffer();
  return `data:image/png;base64,${buf.toString('base64')}`;
}

export default async function Image({ params }: { params: Promise<{ industry: string }> }) {
  const industry = getIndustry((await params).industry);
  const page = industry ? getIndustryPage(industry.slug) : undefined;
  const name = industry?.name ?? 'Industries';
  const headline = page?.hero.h1 ?? `Growth systems for ${name.toLowerCase()} businesses.`;

  const [serif, sans, logo, plate, cutout] = await Promise.all([
    readFile(path.join(root, 'src/assets/fonts/newsreader-500.ttf')),
    readFile(path.join(root, 'src/assets/fonts/ibm-plex-sans-600.ttf')),
    inline('/images/logos/service-foundry-logo.webp', 360),
    page ? inline(page.hero.plate, 1200) : null,
    page ? inline(page.hero.cutout.src, 700) : null,
  ]);

  // Fit the cutout inside the right 620×630 of the card, anchored bottom-right, whatever its shape.
  const fit = page ? Math.min(630 / page.hero.cutout.height, 620 / page.hero.cutout.width) : 0;
  const cutoutW = page ? Math.round(page.hero.cutout.width * fit) : 0;
  const cutoutH = page ? Math.round(page.hero.cutout.height * fit) : 0;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0f172a' }}>
        {plate && (
          // eslint-disable-next-line jsx-a11y/alt-text
          <img src={plate} width={1200} height={630} style={{ position: 'absolute', inset: 0, objectFit: 'cover' }} />
        )}
        {cutout && (
          // eslint-disable-next-line jsx-a11y/alt-text
          <img src={cutout} width={cutoutW} height={cutoutH} style={{ position: 'absolute', bottom: 0, right: 0 }} />
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            background: page
              ? 'linear-gradient(90deg, rgba(15,23,42,0.94) 0%, rgba(15,23,42,0.8) 42%, rgba(15,23,42,0) 70%)'
              : 'linear-gradient(135deg, #0f172a 0%, #1e2f5c 100%)',
          }}
        />
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: page ? 640 : 1000,
            height: '100%',
            padding: '56px 0 56px 64px',
          }}
        >
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img src={logo} width={225} height={60} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                fontFamily: 'Plex',
                fontSize: 22,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: '#6495ed',
                marginBottom: 20,
              }}
            >
              {name}
            </div>
            <div style={{ fontFamily: 'Newsreader', fontSize: 66, lineHeight: 1.04, letterSpacing: -1.5, color: '#ffffff' }}>
              {headline}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Newsreader', data: serif, weight: 500, style: 'normal' },
        { name: 'Plex', data: sans, weight: 600, style: 'normal' },
      ],
    },
  );
}
