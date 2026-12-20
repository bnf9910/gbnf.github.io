'use client';

import { useEffect, useState } from 'react';

/**
 * Preview only. A small bar for switching between the colour options, so
 * they can be compared on the real pages. It is removed once one is chosen.
 */
const OPTIONS = [
  { id: '', label: '현재' },
  { id: 'signal', label: 'A 시그널' },
  { id: 'cobalt', label: 'B 코발트' },
  { id: 'heritage', label: 'C 헤리티지' },
];

export function ThemeSwitch() {
  const [theme, setTheme] = useState('');

  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') ?? '');
  }, []);

  function choose(id: string) {
    setTheme(id);
    if (id) document.documentElement.setAttribute('data-theme', id);
    else document.documentElement.removeAttribute('data-theme');
    try {
      sessionStorage.setItem('theme', id);
    } catch {
      /* Private browsing: the choice simply does not persist. */
    }
  }

  return (
    <div className="theme-switch" role="group" aria-label="색상 시안">
      <span>색상 시안</span>
      {OPTIONS.map((o) => (
        <button key={o.id} type="button" aria-pressed={theme === o.id} onClick={() => choose(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
