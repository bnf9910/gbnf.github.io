import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { SERVICE_SLUGS, groupOf, isServiceSlug } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const t = await getTranslations({ locale, namespace: 'services.items' });
  return buildMetadata({
    title: t(`${slug}.name`),
    description: t(`${slug}.summary`),
    locale,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'services' });

  const group = groupOf(slug);
  const next = SERVICE_SLUGS[(SERVICE_SLUGS.indexOf(slug) + 1) % SERVICE_SLUGS.length];

  return (
    <>
      <section className="page-hero wrap">
        <div className="grid">
          <p className="t-label">
            {group === 'front' ? t('frontLabel') : t('backLabel')} ·{' '}
            {group === 'front' ? t('frontSub') : t('backSub')}
          </p>
          <h1 className="t-title">{t(`items.${slug}.name`)}</h1>
          <p className="t-lead">{t(`items.${slug}.summary`)}</p>
        </div>
      </section>

      <section className="section wrap rule">
        <div className="grid">
          <div className="detail-scope">
            <span className="t-label">{t('scopeLabel')}</span>
            <ul>
              {(t.raw(`items.${slug}.scope`) as string[]).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="detail-measure">
            <span className="t-label">{t('measureLabel')}</span>
            <p className="t-lead">{t(`items.${slug}.measure`)}</p>
            <Link href="/contact" className="btn btn-ink">
              {t('ctaLabel')}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <nav className="pager wrap">
        <Link href="/services" className="t-lead">
          {t('allLabel')}
        </Link>
        <Link href={`/services/${next}`} className="next">
          <span className="t-label">{t('nextLabel')}</span>
          <span className="t-h2" style={{ display: 'block' }}>
            {t(`items.${next}.name`)}
          </span>
        </Link>
      </nav>
    </>
  );
}
