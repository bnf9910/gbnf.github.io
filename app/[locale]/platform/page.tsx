import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { PlatformMock } from '@/components/site/PlatformMock';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({
    title: t('nav.platform'),
    description: t('platform.lede'),
    locale,
    path: '/platform',
  });
}

export default async function PlatformPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'platform' });
  const features = t.raw('features') as Array<{ title: string; text: string }>;

  return (
    <>
      <section className="page-hero wrap">
        <div className="grid">
          <p className="t-label">
            <span className="dot" />
            {t('status')}
          </p>
          <h1 className="t-title">{t('title')}</h1>
          <p className="t-lead">{t('lede')}</p>
        </div>
      </section>

      <section className="plat-stage on-ink wrap">
        <PlatformMock caption={t('illustration')} />
      </section>

      <section className="wrap" aria-label={t('featuresLabel')}>
        {features.map((f, i) => (
          <article key={f.title} className="std grid">
            <span className="num">{i + 1}</span>
            <div className="std-head">
              <h2 className="t-h2">{f.title}</h2>
            </div>
            <p className="std-text">{f.text}</p>
          </article>
        ))}
      </section>

      <section className="sector section wrap rule">
        <div className="grid">
          <p className="t-label">{t('forLabel')}</p>
          <div className="sector-body">
            <p className="t-big">{t('forText')}</p>
            <Link href="/contact" className="btn btn-ink" style={{ marginTop: 'clamp(28px, 3vw, 44px)' }}>
              {t('cta')}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
