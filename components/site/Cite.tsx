import { Link } from '@/i18n/routing';

/** Bracketed reference numbers that link to the list on the Data Science page. */
export function Cite({ refs, local = false }: { refs?: number[]; local?: boolean }) {
  if (!refs || refs.length === 0) return null;
  return (
    <>
      {refs.map((n) =>
        local ? (
          <a key={n} className="cite" href={`#ref-${n}`}>
            [{n}]
          </a>
        ) : (
          <Link key={n} className="cite" href={`/data-science#ref-${n}`}>
            [{n}]
          </Link>
        ),
      )}
    </>
  );
}
