import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { Cta } from '@/components/site/Cta';
import { Mesh } from '@/components/site/Mesh';
import { ServiceGlyph } from '@/components/site/ServiceGlyph';
import { BACK, FRONT, type ServiceSlug } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({ title: t('nav.services'), description: t('services.lede'), locale, path: '/services' });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'services' });

  const group = (slugs: readonly ServiceSlug[], word: string, sub: string, dark: boolean) => (
    <section className={`section ${dark ? 'dark' : 'tint'}`}>
      <div className="group-head">
        <h2 className="h1">{word}</h2>
        <p className="lead">{sub}</p>
      </div>
      {slugs.map((slug) => (
        <article key={slug} className="card svc" id={slug}>
          <div className="svc-name">
            <ServiceGlyph slug={slug} />
            <div>
              <h3 className="h2" style={{ fontSize: 'clamp(26px, 2.8vw, 42px)' }}>
                {t(`items.${slug}.name`)}
              </h3>
              <p>{t(`items.${slug}.summary`)}</p>
              <Link href={`/services/${slug}`} className="text-link">
                {t('moreLabel')}
                <Arrow />
              </Link>
            </div>
          </div>
          <div>
            <span className="kicker">{t('scopeLabel')}</span>
            <ul className="lines" style={{ marginTop: 10 }}>
              {(t.raw(`items.${slug}.scope`) as string[]).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="kicker">{t('measureLabel')}</span>
            <p>{t(`items.${slug}.measure`)}</p>
          </div>
        </article>
      ))}
    </section>
  );

  return (
    <>
      <section className="page-hero">
        <Mesh />
        <h1 className="h1">{t('title')}</h1>
        <p className="lead">{t('lede')}</p>
      </section>

      {group(FRONT, t('frontLabel'), t('frontSub'), false)}
      {group(BACK, t('backLabel'), t('backSub'), true)}

      <section className="section">
        <div className="head" style={{ marginBottom: 0 }}>
          <div>
            <span className="kicker">{t('industries.label')}</span>
            <h2 className="h2">{t('industries.title')}</h2>
          </div>
          <p className="lead">{t('industries.text')}</p>
        </div>
      </section>

      <Cta />
    </>
  );
}
