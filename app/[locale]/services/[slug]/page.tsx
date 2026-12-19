import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { Cite } from '@/components/site/Cite';
import { Mesh } from '@/components/site/Mesh';
import { ServiceGlyph } from '@/components/site/ServiceGlyph';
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
  const approach = t.raw(`items.${slug}.approach`) as Array<{ title: string; text: string }>;
  const noteRefs = t.raw(`items.${slug}.noteRefs`) as number[];

  return (
    <>
      <section className="page-hero">
        <Mesh />
        <span className="chip">
          <i />
          {group === 'front' ? t('frontLabel') : t('backLabel')} · {group === 'front' ? t('frontSub') : t('backSub')}
        </span>
        <h1 className="h1">{t(`items.${slug}.name`)}</h1>
        <p className="lead">{t(`items.${slug}.summary`)}</p>
      </section>

      <section className="section tint">
        <div className="detail-grid">
          <div className="card">
            <span className="kicker">{t('scopeLabel')}</span>
            <ul className="lines" style={{ fontSize: 'clamp(16px, 1.4vw, 19px)' }}>
              {(t.raw(`items.${slug}.scope`) as string[]).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <ServiceGlyph slug={slug} />
            <span className="kicker" style={{ marginTop: 22 }}>
              {t('measureLabel')}
            </span>
            <p className="h3" style={{ color: 'var(--ink)', fontWeight: 500 }}>
              {t(`items.${slug}.measure`)}
            </p>
            <Link href="/contact" className="btn big" style={{ marginTop: 28 }}>
              {t('ctaLabel')}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="head">
          <div>
            <span className="kicker">{t('approachLabel')}</span>
            <h2 className="h2">{t('approachTitle')}</h2>
          </div>
        </div>
        <ol className="steps" style={{ '--n': approach.length } as React.CSSProperties}>
          {approach.map((step, i) => (
            <li key={step.title}>
              <span className="num">{i + 1}</span>
              <h3 className="h3">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section dark">
        <span className="kicker">{t('noteLabel')}</span>
        <p className="note" style={{ marginTop: 18 }}>
          {t(`items.${slug}.note`)}
          <Cite refs={noteRefs} />
        </p>
      </section>

      <nav className="pager">
        <Link href="/services" className="text-link">
          {t('allLabel')}
        </Link>
        <Link href={`/services/${next}`} className="next">
          <span className="kicker">{t('nextLabel')}</span>
          <span className="h2" style={{ display: 'block' }}>
            {t(`items.${next}.name`)}
          </span>
        </Link>
      </nav>
    </>
  );
}
