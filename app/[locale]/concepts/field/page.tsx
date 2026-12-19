import { Geist_Mono } from 'next/font/google';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { PlatformMock } from '@/components/site/PlatformMock';
import { PointField } from '@/components/concepts/PointField';
import { HoverList } from '@/components/concepts/HoverList';
import { Switcher } from '@/components/concepts/Switcher';
import { SERVICE_SLUGS, SITE, groupOf } from '@/lib/site';
import './field.css';

const mono = Geist_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-geist-mono' });

export const metadata = { title: 'Design G · Field', robots: { index: false } };

type Props = { params: Promise<{ locale: string }> };

export default async function FieldConcept({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const items = t.raw('home.method.items') as Array<{ title: string; text: string }>;
  const tags = (t.raw('method.standards') as Array<{ tag: string }>).map((s) => s.tag);

  const services = SERVICE_SLUGS.map((slug) => ({
    slug,
    name: t(`services.items.${slug}.name`),
    summary: t(`services.items.${slug}.summary`),
    group: groupOf(slug) === 'front' ? t('home.front.word') : t('home.back.word'),
  }));

  return (
    <div className={`concept fld ${mono.variable}`}>
      <Switcher current="field" />

      {/* HERO */}
      <section className="fld-hero">
        <PointField />
        <header className="fld-bar">
          <Link href="/" className="fld-logo">
            B&amp;F
          </Link>
          <nav>
            <Link href="/services">{t('nav.services')}</Link>
            <Link href="/platform">{t('nav.platform')}</Link>
            <Link href="/data-science">{t('nav.method')}</Link>
            <Link href="/about">{t('nav.about')}</Link>
            <Link href="/contact">{t('nav.contact')}</Link>
          </nav>
        </header>

        <div className="fld-hero-body">
          <h1>
            <span>{t('home.hero.line1')}</span>
            <span>{t('home.hero.line2')}</span>
          </h1>
          <div className="fld-hero-foot">
            <p>{t('home.hero.lede')}</p>
            <Link href="/contact" className="fld-btn">
              {t('home.hero.cta')}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="fld-section">
        <div className="fld-head">
          <span>01</span>
          <h2>{t('services.title')}</h2>
        </div>
        <HoverList items={services} />
      </section>

      {/* PLATFORM */}
      <section className="fld-section fld-platform">
        <div className="fld-head">
          <span>02</span>
          <h2>{t('platform.homeTitle')}</h2>
        </div>
        <div className="fld-platform-body">
          <div>
            <p className="fld-status">
              <i />
              {t('platform.status')}
            </p>
            <p className="fld-lede">{t('platform.homeText')}</p>
            <Link href="/platform" className="fld-link">
              {t('platform.homeLink')}
              <Arrow />
            </Link>
          </div>
          <PlatformMock caption={t('platform.illustration')} />
        </div>
      </section>

      {/* DATA SCIENCE */}
      <section className="fld-section">
        <div className="fld-head">
          <span>03</span>
          <h2>{t('home.method.title')}</h2>
        </div>
        <p className="fld-lede wide">{t('home.method.lede')}</p>
        <ol className="fld-std">
          {items.map((item, i) => (
            <li key={item.title}>
              <code>{[tags[0], tags[1], tags[3]][i]}</code>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/data-science" className="fld-link">
          {t('home.method.link')}
          <Arrow />
        </Link>
      </section>

      {/* CONTACT */}
      <section className="fld-cta">
        <h2>
          <Link href="/contact">
            {t('home.cta.title')}
            <Arrow />
          </Link>
        </h2>
        <div className="fld-cta-foot">
          <p>{t('home.cta.text')}</p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        <p className="fld-base">
          <span>{t('footer.copyright')}</span>
          <span>{t('footer.address')}</span>
        </p>
      </section>
    </div>
  );
}
