'use client';

import { useEffect, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { routing, localeLabels, type Locale } from '@/i18n/routing';

export function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [showLocaleMenu, setShowLocaleMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();
    onResize();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (path: string) => pathname.startsWith(path);

  const navItems = [
    { href: '/work', label: t('work') },
    { href: '/services', label: t('services') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: scrolled ? '14px 48px' : '20px 48px',
          background: 'rgba(255,255,255,.92)',
          backdropFilter: 'saturate(180%) blur(18px)',
          WebkitBackdropFilter: 'saturate(180%) blur(18px)',
          borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
          transition: 'padding .3s ease, border-color .3s ease',
        }}
      >
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/bnf-logo-mark-light.png" alt="BnF" style={{ width: 28, height: 28, objectFit: 'contain' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, letterSpacing: '.04em', color: 'var(--ink)' }}>
            BnF
          </span>
        </Link>

        {/* DESKTOP MENU */}
        {!isMobile && (
          <ul style={{ display: 'flex', gap: 42, listStyle: 'none' }}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: '.12em',
                    textTransform: 'uppercase',
                    color: 'var(--ink)',
                    position: 'relative',
                    padding: '6px 0',
                    borderBottom: isActive(item.href) ? '1px solid var(--ink)' : '1px solid transparent',
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* DESKTOP RIGHT (locale + CTA) */}
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowLocaleMenu((v) => !v)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '.14em',
                  color: 'var(--gray-500)',
                  padding: '8px 12px',
                  border: '1px solid var(--line-strong)',
                  borderRadius: 2,
                }}
              >
                {localeLabels[locale]} ▾
              </button>
              {showLocaleMenu && (
                <ul
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '100%',
                    marginTop: 4,
                    listStyle: 'none',
                    background: '#fff',
                    border: '1px solid var(--line-strong)',
                    minWidth: 120,
                    boxShadow: '0 4px 12px rgba(0,0,0,.08)',
                  }}
                >
                  {routing.locales.map((loc) => (
                    <li key={loc}>
                      <Link
                        href={pathname}
                        locale={loc}
                        onClick={() => setShowLocaleMenu(false)}
                        style={{
                          display: 'block',
                          padding: '10px 14px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: 11,
                          letterSpacing: '.14em',
                          color: loc === locale ? 'var(--ink)' : 'var(--gray-500)',
                          fontWeight: loc === locale ? 600 : 400,
                        }}
                      >
                        {localeLabels[loc]}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              href="/contact"
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '.16em',
                textTransform: 'uppercase',
                color: '#fff',
                background: 'var(--ink)',
                padding: '12px 22px',
              }}
            >
              {t('cta')}
            </Link>
          </div>
        )}

        {/* MOBILE HAMBURGER */}
        {isMobile && (
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            style={{
              width: 36,
              height: 36,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 6,
              padding: 0,
            }}
          >
            <span style={{
              display: 'block', width: 22, height: 1.5, background: 'var(--ink)',
              transition: 'transform .25s ease, opacity .25s ease',
              transform: mobileOpen ? 'translateY(4px) rotate(45deg)' : 'none',
            }} />
            <span style={{
              display: 'block', width: 22, height: 1.5, background: 'var(--ink)',
              transition: 'opacity .25s ease',
              opacity: mobileOpen ? 0 : 1,
            }} />
            <span style={{
              display: 'block', width: 22, height: 1.5, background: 'var(--ink)',
              transition: 'transform .25s ease',
              transform: mobileOpen ? 'translateY(-4px) rotate(-45deg)' : 'none',
            }} />
          </button>
        )}
      </nav>

      {/* MOBILE FULLSCREEN MENU */}
      {isMobile && mobileOpen && (
        <div
          style={{
            position: 'fixed',
            top: 64,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99,
            background: '#fff',
            padding: '40px 20px',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
          }}
        >
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 40 }}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'block',
                    fontSize: 28,
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: 'var(--ink)',
                    padding: '14px 0',
                    borderBottom: '1px solid var(--line)',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '.16em',
              textTransform: 'uppercase',
              color: '#fff',
              background: 'var(--ink)',
              padding: '18px 22px',
              marginBottom: 28,
            }}
          >
            {t('cta')}
          </Link>

          <div style={{ paddingTop: 24, borderTop: '1px solid var(--line)' }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.18em',
              textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: 14,
            }}>LANGUAGE</div>
            <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {routing.locales.map((loc) => (
                <li key={loc}>
                  <Link
                    href={pathname}
                    locale={loc}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      padding: '10px 8px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      letterSpacing: '.14em',
                      border: '1px solid var(--line-strong)',
                      color: loc === locale ? 'var(--ink)' : 'var(--gray-500)',
                      fontWeight: loc === locale ? 600 : 400,
                      background: loc === locale ? 'var(--bg)' : 'transparent',
                    }}
                  >
                    {localeLabels[loc]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
