'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const items = [
    { href: '/services', label: t('services') },
    { href: '/solutions', label: t('solutions') },
    { href: '/platform', label: t('platform') },
    { href: '/data-science', label: t('method') },
    { href: '/about', label: t('about') },
  ];

  return (
    <>
      <header className="bar">
        <Link href="/" className="logo" aria-label={t('home')}>
          <img src="/bnf-logo-mark-light.png" alt="" width={19} height={24} />
          <span>B&amp;F</span>
        </Link>

        <nav className="bar-nav">
          {items.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname.startsWith(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="bar-right">
          <Link href="/contact" className="btn">
            {t('contact')}
          </Link>
          <button
            type="button"
            className="bar-menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t('close') : t('menu')}
          </button>
        </div>
      </header>

      {open && (
        <div className="menu" id="site-menu">
          <nav className="menu-links">
            {items.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)}>
              {t('contact')}
            </Link>
          </nav>
          <a className="menu-foot" href="mailto:info@gbnf.kr">
            info@gbnf.kr
          </a>
        </div>
      )}
    </>
  );
}
