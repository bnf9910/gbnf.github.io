import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'prod-files-secure.s3.us-west-2.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 's3.us-west-2.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'www.notion.so',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['framer-motion', 'gsap'],
  },
  async redirects() {
    // Addresses from earlier versions of the site point to their new homes.
    const oldLocales = 'ko|ja|zh-CN|zh-TW|mn|fil|th|vi';
    const moved = {
      '/services/branding': '/services/campaigns',
      '/services/performance': '/services/campaigns',
      '/services/social': '/services/campaigns',
      '/services/pr': '/services/experience',
      '/services/martech': '/services/automation',
      '/services/global': '/services',
      '/services/mso': '/services',
      '/method': '/data-science',
      '/work': '/',
      '/work/:slug': '/',
    };

    return [
      { source: `/:locale(${oldLocales})`, destination: '/', permanent: false },
      { source: `/:locale(${oldLocales})/:path*`, destination: '/:path*', permanent: false },
      ...Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: false })),
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
