export const SITE = {
  name: 'B&F',
  legalName: 'B&F Inc.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://gbnf.kr',
  email: 'info@gbnf.kr',
  phone: '+82 2 588 9910',
  phoneHref: 'tel:+8225889910',
  address: {
    street: '25, Nonhyeon-ro 160-gil',
    locality: 'Gangnam-gu',
    region: 'Seoul',
    country: 'KR',
  },
} as const;

// "Front" is what customers see, "Back" is what makes it work.
export const FRONT = ['campaigns', 'content', 'experience'] as const;
export const BACK = ['data', 'automation', 'platforms', 'infrastructure'] as const;

export const SERVICE_SLUGS = [...FRONT, ...BACK] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export function groupOf(slug: ServiceSlug): 'front' | 'back' {
  return (FRONT as readonly string[]).includes(slug) ? 'front' : 'back';
}

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(slug);
}
