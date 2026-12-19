import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { BACK, FRONT, type ServiceSlug } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({
    title: t('nav.services'),
    description: t('services.lede'),
    locale,
    path: '/services',
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'services' });

  const group = (slugs: readonly ServiceSlug[], word: string, sub: string, dark: boolean) => (
    <section className={`svc-group wrap${dark ? ' on-ink' : ' rule'}`}>
      <div className="svc-group-head">
        <h2 className="fb-word">{word}</h2>
        <p className="t-lead">{sub}</p>
      </div>
      {slugs.map((slug) => (
        <article key={slug} className="svc-row grid">
          <h3 className="svc-name t-h2">
            <Link href={`/services/${slug}`}>
              {t(`items.${slug}.name`)}
              <Arrow />
            </Link>
          </h3>
          <div className="svc-body">
            <p>{t(`items.${slug}.summary`)}</p>
            <ul>
              {(t.raw(`items.${slug}.scope`) as string[]).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="svc-measure">
            <span className="t-label">{t('measureLabel')}</span>
            <p>{t(`items.${slug}.measure`)}</p>
          </div>
        </article>
      ))}
    </section>
  );

  return (
    <>
      <section className="page-hero wrap">
        <div className="grid">
          <h1 className="t-title">{t('title')}</h1>
          <p className="t-lead">{t('lede')}</p>
        </div>
      </section>

      {group(FRONT, t('frontLabel'), t('frontSub'), false)}
      {group(BACK, t('backLabel'), t('backSub'), true)}

      <section className="sector section wrap">
        <div className="grid">
          <p className="t-label">{t('industries.label')}</p>
          <div className="sector-body">
            <h2 className="t-h2">{t('industries.title')}</h2>
            <p className="t-lead">{t('industries.text')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
