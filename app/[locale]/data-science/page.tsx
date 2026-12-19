import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Cite } from '@/components/site/Cite';
import { Cta } from '@/components/site/Cta';
import { Mesh } from '@/components/site/Mesh';
import { REFERENCES } from '@/lib/references';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

interface Standard {
  title: string;
  text: string;
  tag: string;
  refs: number[];
}
interface Rung {
  title: string;
  text: string;
  refs: number[];
}
interface Method {
  name: string;
  use: string;
  assumes: string;
  refs: number[];
}
interface Term {
  term: string;
  def: string;
  formula?: string;
  refs?: number[];
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'method' });
  return buildMetadata({ title: t('title'), description: t('lede'), locale, path: '/data-science' });
}

export default async function DataSciencePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'method' });

  const ladder = t.raw('ladder') as Rung[];
  const standards = t.raw('standards') as Standard[];
  const design = t.raw('design') as Array<{ title: string; text: string }>;
  const methods = t.raw('methods') as Method[];
  const terms = t.raw('terms') as Term[];

  return (
    <>
      <section className="page-hero">
        <Mesh />
        <h1 className="h1">{t('title')}</h1>
        <p className="lead">{t('lede')}</p>
      </section>

      {/* LEVELS OF EVIDENCE */}
      <section className="section">
        <div className="head">
          <div>
            <span className="kicker">{t('ladderLabel')}</span>
            <h2 className="h2">{t('ladderTitle')}</h2>
          </div>
          <p className="lead">{t('ladderLede')}</p>
        </div>
        <ol className="ladder">
          {ladder.map((rung, i) => (
            <li key={rung.title}>
              <span className="num">{i + 1}</span>
              <h3 className="h3">{rung.title}</h3>
              <p className="soft">
                {rung.text}
                <Cite refs={rung.refs} local />
              </p>
              <span className="bar-meter" style={{ '--w': 1 - i * 0.25 } as React.CSSProperties} />
            </li>
          ))}
        </ol>
      </section>

      {/* SIX STANDARDS */}
      <section className="section tint">
        <div className="head">
          <div>
            <span className="kicker">{t('standardsLabel')}</span>
            <h2 className="h2">{t('standardsTitle')}</h2>
          </div>
        </div>
        {standards.map((item, i) => (
          <article key={item.title} className="std">
            <span className="num">{i + 1}</span>
            <div>
              <h3 className="h2" style={{ fontSize: 'clamp(24px, 2.6vw, 40px)' }}>
                {item.title}
              </h3>
              <p className="std-tag">{item.tag}</p>
            </div>
            <p className="soft">
              {item.text}
              <Cite refs={item.refs} local />
            </p>
          </article>
        ))}
      </section>

      {/* DESIGNING A TEST */}
      <section className="section">
        <div className="head">
          <div>
            <span className="kicker">{t('designLabel')}</span>
            <h2 className="h2">{t('designTitle')}</h2>
          </div>
          <p className="lead">{t('designLede')}</p>
        </div>
        <div className="cards c3">
          {design.map((step, i) => (
            <div key={step.title} className="card">
              <span className="num">{i + 1}</span>
              <h3 className="h3">{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
        <div className="card formula" style={{ background: 'var(--tint)' }}>
          <div>
            <span className="kicker">{t('formulaLabel')}</span>
            <code style={{ display: 'block', marginTop: 10 }}>{t('formula')}</code>
          </div>
          <p style={{ marginTop: 0 }}>
            {t('formulaNote')}
            <Cite refs={t.raw('formulaRefs') as number[]} local />
          </p>
        </div>
      </section>

      {/* METHODS */}
      <section className="section tint">
        <div className="head">
          <div>
            <span className="kicker">{t('methodsLabel')}</span>
            <h2 className="h2">{t('methodsTitle')}</h2>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>{t('methodsCols.method')}</th>
                <th>{t('methodsCols.use')}</th>
                <th>{t('methodsCols.assumes')}</th>
              </tr>
            </thead>
            <tbody>
              {methods.map((m) => (
                <tr key={m.name}>
                  <td>
                    {m.name}
                    <Cite refs={m.refs} local />
                  </td>
                  <td>{m.use}</td>
                  <td>{m.assumes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* TERMS */}
      <section className="section">
        <div className="head">
          <div>
            <span className="kicker">{t('termsLabel')}</span>
            <h2 className="h2">{t('termsTitle')}</h2>
          </div>
        </div>
        <dl className="terms">
          {terms.map((item) => (
            <div key={item.term}>
              <dt className="h3">{item.term}</dt>
              <dd>
                {item.def}
                <Cite refs={item.refs} local />
                {item.formula && <code>{item.formula}</code>}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* AI */}
      <section className="section dark">
        <div className="head">
          <div>
            <span className="kicker">{t('ai.label')}</span>
            <h2 className="h2">{t('ai.title')}</h2>
          </div>
        </div>
        <div className="cards c2">
          <div className="card">
            <span className="kicker">{t('ai.doesLabel')}</span>
            <ul className="lines" style={{ fontSize: 'clamp(16px, 1.4vw, 19px)' }}>
              {(t.raw('ai.does') as string[]).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <span className="kicker">{t('ai.doesNotLabel')}</span>
            <ul className="lines" style={{ fontSize: 'clamp(16px, 1.4vw, 19px)' }}>
              {(t.raw('ai.doesNot') as string[]).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* REFERENCES */}
      <section className="section">
        <div className="head">
          <div>
            <span className="kicker">{t('refsNote')}</span>
            <h2 className="h2">{t('refsLabel')}</h2>
          </div>
        </div>
        {/* Citations stay in their published language. */}
        <ol className="refs" lang="en">
          {REFERENCES.map((ref, i) => (
            <li key={ref.title} id={`ref-${i + 1}`}>
              <span>
                {ref.authors} ({ref.year}). {ref.title}. <em>{ref.source}</em>.
              </span>
            </li>
          ))}
        </ol>
      </section>

      <Cta />
    </>
  );
}
