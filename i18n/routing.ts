import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

// English is the default (served at "/"); Korean is served at "/ko".
export const routing = defineRouting({
  locales: ['en', 'ko'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: 'EN',
  ko: 'KO',
};

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
