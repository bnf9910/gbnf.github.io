import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site';

function localeUrl(locale: string, path: string): string {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  return `${SITE.url}${prefix}${path}`;
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  locale: string;
  /** Path without the locale prefix, e.g. "/services". Empty for the home page. */
  path?: string;
}

/** Page metadata with canonical URL, hreflang alternates and share image. */
export function buildMetadata({
  title,
  description,
  locale,
  path = '',
}: BuildMetadataOptions): Metadata {
  const canonical = localeUrl(locale, path);

  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localeUrl(l, path);
  languages['x-default'] = localeUrl(routing.defaultLocale, path);

  const image = `${SITE.url}/og.jpg`;

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE.name,
      locale: (locale as Locale) === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

/** Organization JSON-LD. Only facts that are already public on the site. */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: `${SITE.url}/bnf-logo-dark.png`,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
  };
}
