import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SERVICE_SLUGS, SITE } from '@/lib/site';

function url(locale: string, path: string): string {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  return `${SITE.url}${prefix}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/services',
    ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
    '/solutions',
    '/platform',
    '/data-science',
    '/about',
    '/contact',
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    const languages: Record<string, string> = {};
    for (const l of routing.locales) languages[l] = url(l, path);
    languages['x-default'] = url(routing.defaultLocale, path);

    for (const locale of routing.locales) {
      entries.push({
        url: url(locale, path),
        changeFrequency: 'monthly',
        priority: path === '' ? 1 : 0.7,
        alternates: { languages },
      });
    }
  }
  return entries;
}
