import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { Mesh } from '@/components/site/Mesh';
import { PlatformMock } from '@/components/site/PlatformMock';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
type Item = { title: string; text: string };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({ title: t('nav.platform'), description: t('platform.lede'), locale, path: '/platform' });
}

export default async function PlatformPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'platform' });
  const features = t.raw('features') as Item[];
  const flow = t.raw('flow') as Item[];
  const principles = t.raw('principles') as Item[];

  return (
    <>
      <section className="hero">
        <Mesh />
        <div className="hero-text">
          <span className="chip">
            <i />
            {t('status')}
          </span>
          <h1 className="h1" style={{ fontSize: 'clamp(36px, 4.4vw, 68px)' }}>
            {t('title')}
          </h1>
          <p className="lead">{t('lede')}</p>
          <div className="actions">
            <Link href="/contact" className="btn big">
              {t('cta')}
              <Arrow />
            </Link>
          </div>
        </div>
        <div className="hero-ui">
          <PlatformMock />
          <p className="caption">{t('illustration')}</p>
        </div>
      </section>

      <section className="section tint">
        <div className="head">
          <div>
            <span className="kicker">{t('featuresLabel')}</span>
            <h2 className="h2">{t('featuresTitle')}</h2>
          </div>
        </div>
        <div className="cards c3">
          {features.map((f, i) => (
            <div key={f.title} className="card">
              <span className="num">{i + 1}</span>
              <h3 className="h3">{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
          <Link href="/contact" className="tile promo" style={{ minHeight: 0 }}>
            <span className="kicker">{t('status')}</span>
            <h3 className="h3">{t('cta')}</h3>
            <p>{t('forText')}</p>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="head">
          <div>
            <span className="kicker">{t('flowLabel')}</span>
            <h2 className="h2">{t('flowTitle')}</h2>
          </div>
        </div>
        <ol className="flow">
          {flow.map((f, i) => (
            <li key={f.title} className="card">
              <span className="kicker">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h3">{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section dark">
        <div className="head">
          <div>
            <span className="kicker">{t('principlesLabel')}</span>
            <h2 className="h2">{t('principlesTitle')}</h2>
          </div>
        </div>
        <div className="cards c2">
          {principles.map((p) => (
            <div key={p.title} className="card">
              <h3 className="h3">{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="head" style={{ marginBottom: 0 }}>
          <div>
            <span className="kicker">{t('forLabel')}</span>
            <h2 className="h2">{t('forText')}</h2>
          </div>
          <div>
            <Link href="/contact" className="btn big">
              {t('cta')}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
