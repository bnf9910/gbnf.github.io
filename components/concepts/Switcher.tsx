import { Link } from '@/i18n/routing';
import { CONCEPTS, type ConceptId } from '@/lib/concepts';
import './switcher.css';

/** Preview-only bar for moving between the design options. */
export function Switcher({ current }: { current: ConceptId }) {
  return (
    <nav className="switcher" aria-label="Design options">
      <Link href="/concepts" className="switcher-all">
        전체 보기
      </Link>
      {CONCEPTS.map((c) => (
        <Link key={c.id} href={c.href} aria-current={c.id === current ? 'page' : undefined}>
          {c.letter}
          <span> · {c.name}</span>
        </Link>
      ))}
    </nav>
  );
}
