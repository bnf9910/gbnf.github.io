import type { ServiceSlug } from '@/lib/site';

/** One simple line drawing per service. Colour comes from the parent's text colour. */
export function ServiceGlyph({ slug, className }: { slug: ServiceSlug; className?: string }) {
  const common = {
    className: `glyph${className ? ` ${className}` : ''}`,
    viewBox: '0 0 120 120',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 3,
    'aria-hidden': true,
  } as const;

  switch (slug) {
    case 'campaigns':
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="48" />
          <circle cx="60" cy="60" r="30" />
          <circle cx="60" cy="60" r="11" fill="currentColor" stroke="none" />
          <path d="M60 60 L108 12 M92 12 H108 V28" />
        </svg>
      );
    case 'content':
      return (
        <svg {...common}>
          <rect x="10" y="22" width="100" height="76" rx="6" />
          <path d="M50 42 L80 60 L50 78 Z" fill="currentColor" stroke="none" />
          <path d="M22 22 V98 M98 22 V98" strokeDasharray="6 8" />
        </svg>
      );
    case 'experience':
      return (
        <svg {...common}>
          <path d="M60 8 V112 M8 60 H112 M23 23 L97 97 M97 23 L23 97" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );
    case 'data':
      return (
        <svg {...common}>
          <path d="M10 108 H110" />
          <rect x="16" y="78" width="14" height="30" fill="currentColor" stroke="none" />
          <rect x="38" y="62" width="14" height="46" fill="currentColor" stroke="none" />
          <rect x="60" y="48" width="14" height="60" fill="currentColor" stroke="none" />
          <rect x="82" y="22" width="14" height="86" fill="currentColor" stroke="none" />
          <path d="M10 40 H110" strokeDasharray="5 6" />
        </svg>
      );
    case 'automation':
      return (
        <svg {...common}>
          <circle cx="22" cy="60" r="12" />
          <circle cx="98" cy="26" r="12" fill="currentColor" stroke="none" />
          <circle cx="98" cy="94" r="12" />
          <path d="M34 60 C60 60 60 26 86 26 M34 60 C60 60 60 94 86 94" />
        </svg>
      );
    case 'platforms':
      return (
        <svg {...common}>
          <rect x="8" y="16" width="104" height="88" rx="8" />
          <path d="M8 38 H112" />
          <circle cx="22" cy="27" r="3" fill="currentColor" stroke="none" />
          <circle cx="34" cy="27" r="3" fill="currentColor" stroke="none" />
          <rect x="22" y="52" width="32" height="38" fill="currentColor" stroke="none" />
          <path d="M66 56 H98 M66 70 H98 M66 84 H86" />
        </svg>
      );
    case 'infrastructure':
      return (
        <svg {...common}>
          <rect x="12" y="14" width="96" height="26" rx="5" />
          <rect x="12" y="47" width="96" height="26" rx="5" />
          <rect x="12" y="80" width="96" height="26" rx="5" />
          <circle cx="28" cy="27" r="4" fill="currentColor" stroke="none" />
          <circle cx="28" cy="60" r="4" fill="currentColor" stroke="none" />
          <circle cx="28" cy="93" r="4" fill="currentColor" stroke="none" />
          <path d="M46 27 H92 M46 60 H92 M46 93 H92" strokeDasharray="3 7" />
        </svg>
      );
  }
}
