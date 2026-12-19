import { Link } from '@/i18n/routing';
import './switcher.css';

const CONCEPTS = [
  { id: 'signal', label: 'A · Signal', href: '/' },
  { id: 'film', label: 'B · Film', href: '/concepts/film' },
  { id: 'lab', label: 'C · Lab', href: '/concepts/lab' },
  { id: 'poster', label: 'D · Poster', href: '/concepts/poster' },
  { id: 'system', label: 'E · System', href: '/concepts/system' },
  { id: 'studio', label: 'F · Studio', href: '/concepts/studio' },
  { id: 'field', label: 'G · Field', href: '/concepts/field' },
] as const;

/** Preview-only bar for comparing the design options. Removed once one is chosen. */
export function Switcher({ current }: { current: (typeof CONCEPTS)[number]['id'] }) {
  return (
    <nav className="switcher" aria-label="Design options">
      {CONCEPTS.map((c) => (
        <Link key={c.id} href={c.href} aria-current={c.id === current ? 'page' : undefined}>
          {c.label}
        </Link>
      ))}
    </nav>
  );
}
