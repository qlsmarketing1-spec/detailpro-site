/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/ads', destination: '/system', permanent: true },
      { source: '/partners', destination: '/system', permanent: false },
      { source: '/website', destination: '/', permanent: true },
      { source: '/industries/auto-detailing', destination: '/industries/car-detailing', permanent: true },
      { source: '/industries/auto-detailing/:path*', destination: '/industries/car-detailing/:path*', permanent: true },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'storage.googleapis.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'images.ctfassets.net' },
    ],
  },
};

module.exports = nextConfig;
