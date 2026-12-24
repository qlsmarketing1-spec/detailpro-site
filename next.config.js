/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/ads', destination: '/system', permanent: true },
      { source: '/partners', destination: '/system', permanent: false },
      { source: '/website', destination: '/', permanent: true },
      { source: '/industries/auto-detailing', destination: '/industries/car-detailing', permanent: true },
      { source: '/industries/auto-detailing/:path*', destination: '/industries/car-detailing/:path*', permanent: true },
      // The old blog was removed on 2026-12-23 and will be rebuilt. Temporary, so browsers don't cache it:
      // remove these two lines when the new blog ships.
      { source: '/blog', destination: '/', permanent: false },
      { source: '/blog/:slug*', destination: '/', permanent: false },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'storage.googleapis.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

module.exports = nextConfig;
