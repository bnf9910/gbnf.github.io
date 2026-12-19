'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/routing';
import { ServiceGlyph } from '@/components/site/ServiceGlyph';
import type { ServiceSlug } from '@/lib/site';

interface Item {
  slug: ServiceSlug;
  name: string;
  group: string;
  summary: string;
}

/** Service rows. On a pointer device, a drawing of the hovered service follows the cursor. */
export function HoverList({ items }: { items: Item[] }) {
  const [active, setActive] = useState<ServiceSlug | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      if (box.current) box.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fld-list" onMouseLeave={() => setActive(null)}>
      {items.map((item, i) => (
        <Link
          key={item.slug}
          href={`/services/${item.slug}`}
          className="fld-row"
          onMouseEnter={() => setActive(item.slug)}
          onFocus={() => setActive(item.slug)}
        >
          <span className="fld-idx">{String(i + 1).padStart(2, '0')}</span>
          <h3>{item.name}</h3>
          <p>{item.summary}</p>
          <span className="fld-group">{item.group}</span>
        </Link>
      ))}
      <div ref={box} className={`fld-preview${active ? ' is-on' : ''}`} aria-hidden="true">
        {active && <ServiceGlyph slug={active} />}
      </div>
    </div>
  );
}
