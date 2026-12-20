import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { ClaimReview } from '@/components/site/ClaimReview';
import { Cta } from '@/components/site/Cta';
import { Mesh } from '@/components/site/Mesh';
import { PhotoRow } from '@/components/site/PhotoRow';
import { PlatformMock } from '@/components/site/PlatformMock';
import { ServiceGlyph } from '@/components/site/ServiceGlyph';
import { WorkflowMock } from '@/components/site/WorkflowMock';
import { SERVICE_SLUGS, groupOf, type ServiceSlug } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';
import workspace from '@/public/media/studio-workspace.jpg';
import garden from '@/public/media/studio-garden.jpg';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({ title: t('title'), description: t('description'), locale });
}

/** Tiles that take two columns in the services grid. */
const WIDE: ServiceSlug[] = ['campaigns', 'data', 'infrastructure'];

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const steps = t.raw('home.process.steps') as Array<{ title: string; text: string }>;
  const standards = t.raw('home.method.items') as Array<{ title: string; text: string }>;
  const tags = (t.raw('method.standards') as Array<{ tag: string }>).map((s) => s.tag);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <Mesh />
        <div className="hero-text">
          <Link href="/platform" className="chip">
            <i />
            {t('nav.platform')} · {t('platform.status')}
            <Arrow />
          </Link>
          <h1 className="h-display">
            {t('home.hero.line1')}
            <br />
            <em className="grad">{t('home.hero.line2')}</em>
          </h1>
          <p className="lead">{t('home.hero.lede')}</p>
          <div className="actions">
            <Link href="/contact" className="btn big">
              {t('home.hero.cta')}
              <Arrow />
            </Link>
            <Link href="/data-science" className="text-link">
              {t('home.hero.secondary')}
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="hero-ui">
          <PlatformMock />
          <div className="flow-chip" aria-hidden="true">
            <span className="is-done">AI draft</span>
            <i />
            <span className="is-done">Human review</span>
            <i />
            <span>Published</span>
          </div>
          <p className="caption">{t('platform.illustration')}</p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section tint">
        <div className="head">
          <div>
            <span className="kicker">{t('home.intro.label')}</span>
            <h2 className="h2">{t('services.title')}</h2>
          </div>
          <p className="lead">{t('home.intro.text')}</p>
        </div>
        <div className="bento">
          {SERVICE_SLUGS.map((slug) => (
            <Link
              key={slug}
              href={`/services/${slug}`}
              className={`tile${WIDE.includes(slug) ? ' wide' : ''}${slug === 'data' ? ' is-dark' : ''}`}
            >
              <span className="kicker">
                {groupOf(slug) === 'front' ? t('home.front.word') : t('home.back.word')}
              </span>
              <h3 className="h3">{t(`services.items.${slug}.name`)}</h3>
              <p>{t(`services.items.${slug}.summary`)}</p>
              <ServiceGlyph slug={slug} />
            </Link>
          ))}
          <Link href="/platform" className="tile wide promo">
            <span className="kicker">{t('platform.status')}</span>
            <h3 className="h3">{t('platform.homeTitle')}</h3>
            <p>{t('platform.homeText')}</p>
            <span className="text-link">
              {t('platform.homeLink')}
              <Arrow />
            </span>
          </Link>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="section">
        <div className="split">
          <div>
            <span className="kicker">{t('solutions.homeLabel')}</span>
            <h2 className="h2">{t('solutions.homeTitle')}</h2>
            <p className="lead">{t('solutions.homeText')}</p>
            <Link href="/solutions" className="text-link">
              {t('solutions.homeLink')}
              <Arrow />
            </Link>
          </div>
          <WorkflowMock caption={t('solutions.illustration')} />
        </div>
      </section>

      {/* PROCESS */}
      <section className="section tint">
        <div className="head">
          <div>
            <span className="kicker">{t('home.process.label')}</span>
            <h2 className="h2">{t('home.process.title')}</h2>
          </div>
          <p className="lead">{t('home.process.lede')}</p>
        </div>
        <ol className="steps" style={{ '--n': steps.length } as React.CSSProperties}>
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="num">{i + 1}</span>
              <h3 className="h3">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* DATA SCIENCE */}
      <section className="section dark">
        <div className="head">
          <h2 className="h2">{t('home.method.title')}</h2>
          <p className="lead">{t('home.method.lede')}</p>
        </div>
        <ol className="steps">
          {standards.map((item, i) => (
            <li key={item.title}>
              <span className="num">{i + 1}</span>
              <code>{[tags[0], tags[1], tags[3]][i]}</code>
              <h3 className="h3">{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/data-science" className="text-link after-steps">
          {t('home.method.link')}
          <Arrow />
        </Link>
      </section>

      {/* WHERE WE STARTED */}
      <section className="section">
        <div className="split">
          <div>
            <span className="kicker">{t('home.roots.label')}</span>
            <h2 className="h2">{t('home.roots.title')}</h2>
            <p className="lead">{t('home.roots.text')}</p>
          </div>
          <ClaimReview caption={t('home.roots.illustration')} />
        </div>
      </section>

      {/* STUDIO */}
      <section className="section tint">
        <div className="head">
          <div>
            <span className="kicker">{t('home.studio.label')}</span>
            <h2 className="h2">{t('home.studio.title')}</h2>
          </div>
          <div>
            <p className="lead">{t('home.studio.text')}</p>
            <Link href="/about" className="text-link" style={{ marginTop: 16 }}>
              {t('home.studio.link')}
              <Arrow />
            </Link>
          </div>
        </div>
        <PhotoRow
          photos={[
            { src: workspace, alt: t('home.studio.alt.workspace') },
            { src: garden, alt: t('home.studio.alt.garden') },
          ]}
        />
      </section>

      <Cta />
    </>
  );
}
