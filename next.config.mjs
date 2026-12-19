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
    // Languages and service pages from the previous site point to their new homes.
    const oldLocales = 'ja|zh-CN|zh-TW|mn|fil|th|vi';
    const oldServices = {
      branding: '/campaigns',
      performance: '/campaigns',
      social: '/campaigns',
      pr: '/experience',
      martech: '/automation',
      global: '',
      mso: '',
    };

    const rules = [
      { source: `/:locale(${oldLocales})`, destination: '/', permanent: false },
      { source: `/:locale(${oldLocales})/:path*`, destination: '/:path*', permanent: false },
    ];
    for (const prefix of ['', '/ko']) {
      rules.push({ source: `${prefix}/work`, destination: prefix || '/', permanent: false });
      rules.push({ source: `${prefix}/work/:slug`, destination: prefix || '/', permanent: false });
      for (const [from, to] of Object.entries(oldServices)) {
        rules.push({
          source: `${prefix}/services/${from}`,
          destination: `${prefix}/services${to}`,
          permanent: false,
        });
      }
    }
    return rules;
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
