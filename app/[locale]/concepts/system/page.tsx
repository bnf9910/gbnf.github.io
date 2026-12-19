import { Geist, Geist_Mono } from 'next/font/google';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { PlatformMock } from '@/components/site/PlatformMock';
import { ServiceGlyph } from '@/components/site/ServiceGlyph';
import { Switcher } from '@/components/concepts/Switcher';
import { SERVICE_SLUGS, SITE, groupOf, type ServiceSlug } from '@/lib/site';
import './system.css';

const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' });
const geistMono = Geist_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-geist-mono' });

export const metadata = { title: 'Design E · System', robots: { index: false } };

type Props = { params: Promise<{ locale: string }> };

/** Tiles that take two columns in the grid. */
const WIDE: ServiceSlug[] = ['campaigns', 'data', 'infrastructure'];

export default async function SystemConcept({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const items = t.raw('home.method.items') as Array<{ title: string; text: string }>;
  const tags = (t.raw('method.standards') as Array<{ tag: string }>).map((s) => s.tag);

  return (
    <div className={`concept sys ${geist.variable} ${geistMono.variable}`}>
      <Switcher current="system" />

      <header className="sys-bar">
        <Link href="/" className="sys-logo">
          B&amp;F
        </Link>
        <nav>
          <Link href="/services">{t('nav.services')}</Link>
          <Link href="/platform">{t('nav.platform')}</Link>
          <Link href="/data-science">{t('nav.method')}</Link>
          <Link href="/about">{t('nav.about')}</Link>
        </nav>
        <Link href="/contact" className="sys-btn">
          {t('nav.contact')}
        </Link>
      </header>

      {/* HERO */}
      <section className="sys-hero">
        <div className="sys-mesh" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="sys-hero-text">
          <Link href="/platform" className="sys-chip">
            <span />
            {t('nav.platform')} · {t('platform.status')}
            <Arrow />
          </Link>
          <h1>
            {t('home.hero.line1')}
            <br />
            <em>{t('home.hero.line2')}</em>
          </h1>
          <p>{t('home.hero.lede')}</p>
          <div className="sys-actions">
            <Link href="/contact" className="sys-btn big">
              {t('home.hero.cta')}
              <Arrow />
            </Link>
            <Link href="/data-science" className="sys-text-link">
              {t('home.hero.secondary')}
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="sys-hero-ui">
          <PlatformMock />
          <div className="sys-float" aria-hidden="true">
            <span className="is-done">AI draft</span>
            <i />
            <span className="is-done">Human review</span>
            <i />
            <span>Published</span>
          </div>
          <p className="sys-caption">{t('platform.illustration')}</p>
        </div>
      </section>

      {/* SERVICES — bento */}
      <section className="sys-section">
        <div className="sys-head">
          <h2>{t('services.title')}</h2>
          <p>{t('services.lede')}</p>
        </div>
        <div className="sys-bento">
          {SERVICE_SLUGS.map((slug) => (
            <Link
              key={slug}
              href={`/services/${slug}`}
              className={`sys-tile${WIDE.includes(slug) ? ' wide' : ''}${slug === 'data' ? ' dark' : ''}`}
            >
              <span className="sys-kicker">
                {groupOf(slug) === 'front' ? t('home.front.word') : t('home.back.word')}
              </span>
              <h3>{t(`services.items.${slug}.name`)}</h3>
              <p>{t(`services.items.${slug}.summary`)}</p>
              <ServiceGlyph slug={slug} />
            </Link>
          ))}
          <Link href="/platform" className="sys-tile wide promo">
            <span className="sys-kicker">{t('platform.status')}</span>
            <h3>{t('platform.homeTitle')}</h3>
            <p>{t('platform.homeText')}</p>
            <span className="sys-text-link">
              {t('platform.homeLink')}
              <Arrow />
            </span>
          </Link>
        </div>
      </section>

      {/* DATA SCIENCE */}
      <section className="sys-science">
        <div className="sys-head">
          <h2>{t('home.method.title')}</h2>
          <p>{t('home.method.lede')}</p>
        </div>
        <ol>
          {items.map((item, i) => (
            <li key={item.title}>
              <span className="sys-node">{i + 1}</span>
              <code>{[tags[0], tags[1], tags[3]][i]}</code>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/data-science" className="sys-text-link light">
          {t('home.method.link')}
          <Arrow />
        </Link>
      </section>

      {/* CONTACT */}
      <section className="sys-cta">
        <div className="sys-mesh" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <h2>{t('home.cta.title')}</h2>
        <p>{t('home.cta.text')}</p>
        <div className="sys-actions center">
          <Link href="/contact" className="sys-btn big">
            {t('nav.contact')}
            <Arrow />
          </Link>
          <a href={`mailto:${SITE.email}`} className="sys-text-link">
            {SITE.email}
          </a>
        </div>
      </section>

      <footer className="sys-foot">
        <span>{t('footer.copyright')}</span>
        <span>{t('footer.address')}</span>
      </footer>
    </div>
  );
}
