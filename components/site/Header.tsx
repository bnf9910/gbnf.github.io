'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '/concepts/signal';

  // On the home page the header sits on the dark hero until it is scrolled past.
  const [solid, setSolid] = useState(!isHome);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setSolid(true);
      return;
    }
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 96);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const items = [
    { href: '/services', label: t('services') },
    { href: '/platform', label: t('platform') },
    { href: '/data-science', label: t('method') },
    { href: '/about', label: t('about') },
  ];

  return (
    <>
      <header className={`hdr${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
        <Link href="/" className="hdr-brand" aria-label={t('home')}>
          <img className="mark-light" src="/bnf-mark-white.png" alt="" width={18} height={26} />
          <img className="mark-dark" src="/bnf-logo-mark-light.png" alt="" width={21} height={26} />
          <span>B&amp;F</span>
        </Link>

        <nav className="hdr-nav">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hdr-right">
          <Link href="/contact" className="hdr-contact btn btn-line" style={{ minHeight: 40, padding: '0 18px' }}>
            {t('contact')}
          </Link>
          <button
            type="button"
            className="hdr-menu"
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
          <div className="menu-foot">
            <a href="mailto:info@gbnf.kr">info@gbnf.kr</a>
            </div>
        </div>
      )}
    </>
  );
}
