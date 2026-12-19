import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

// The site is English only. The locale layer stays so another language can be
// added later by listing it here and adding its messages file.
export const routing = defineRouting({
  locales: ['en'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
