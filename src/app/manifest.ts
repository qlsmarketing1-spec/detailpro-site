import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Service Foundry',
    short_name: 'Service Foundry',
    description:
      'Service Foundry builds and runs the whole operating system of a local service business: ads, 24/7 call answering, booking, and follow-up.',
    start_url: '/',
    display: 'browser',
    background_color: '#0f172a',
    theme_color: '#3867c8',
    icons: [
      { src: '/images/logos/service-foundry-icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/images/logos/service-foundry-icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/images/logos/service-foundry-icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
