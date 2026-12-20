import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { Cite } from '@/components/site/Cite';
import { Cta } from '@/components/site/Cta';
import { Mesh } from '@/components/site/Mesh';
import { WorkflowMock } from '@/components/site/WorkflowMock';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
type Item = { title: string; text: string };
type Row = { topic: string; shelf: string; built: string };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({ title: t('nav.solutions'), description: t('solutions.lede'), locale, path: '/solutions' });
}

export default async function SolutionsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'solutions' });
  const types = t.raw('types') as Item[];
  const steps = t.raw('steps') as Item[];
  const principles = t.raw('principles') as Item[];
  const compare = t.raw('compare') as Row[];

  return (
    <>
      <section className="hero">
        <Mesh />
        <div className="hero-text">
          <span className="chip">
            <i />
            {t('label')}
          </span>
          <h1 className="h1" style={{ fontSize: 'clamp(34px, 4.1vw, 64px)' }}>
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
          <WorkflowMock />
          <p className="caption">{t('illustration')}</p>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="section tint">
        <div className="head">
          <div>
            <span className="kicker">{t('typesLabel')}</span>
            <h2 className="h2">{t('typesTitle')}</h2>
          </div>
        </div>
        <div className="cards c2">
          {types.map((item, i) => (
            <div key={item.title} className="card">
              <span className="num">{i + 1}</span>
              <h3 className="h3">{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY BUILT TO ORDER */}
      <section className="section dark">
        <span className="kicker">{t('fitLabel')}</span>
        <h2 className="h2" style={{ marginTop: 14, maxWidth: '16em' }}>
          {t('fitTitle')}
        </h2>
        <p className="note" style={{ marginTop: 28 }}>
          {t('fitText')}
          <Cite refs={t.raw('fitRefs') as number[]} />
        </p>
      </section>

      {/* COMPARISON */}
      <section className="section">
        <div className="head">
          <div>
            <span className="kicker">{t('compareLabel')}</span>
            <h2 className="h2">{t('compareTitle')}</h2>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>
                  <span className="sr-only">Topic</span>
                </th>
                <th>{t('compareCols.shelf')}</th>
                <th>{t('compareCols.built')}</th>
              </tr>
            </thead>
            <tbody>
              {compare.map((row) => (
                <tr key={row.topic}>
                  <td>{row.topic}</td>
                  <td>{row.shelf}</td>
                  <td style={{ color: 'var(--ink)' }}>{row.built}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="soft" style={{ marginTop: 18 }}>
          {t('compareNote')}
        </p>
      </section>

      {/* HOW IT IS BUILT */}
      <section className="section tint">
        <div className="head">
          <div>
            <span className="kicker">{t('stepsLabel')}</span>
            <h2 className="h2">{t('stepsTitle')}</h2>
          </div>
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

      {/* PRINCIPLES */}
      <section className="section dark">
        <div className="head">
          <div>
            <span className="kicker">{t('principlesLabel')}</span>
            <h2 className="h2">{t('principlesTitle')}</h2>
          </div>
        </div>
        <div className="cards c2">
          {principles.map((item) => (
            <div key={item.title} className="card">
              <h3 className="h3">{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VERSUS THE PLATFORM */}
      <section className="section">
        <div className="head" style={{ marginBottom: 0 }}>
          <div>
            <span className="kicker">{t('platformLabel')}</span>
            <p className="note" style={{ marginTop: 14 }}>
              {t('platformText')}
            </p>
          </div>
          <div>
            <Link href="/platform" className="text-link">
              {t('platformLink')}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
