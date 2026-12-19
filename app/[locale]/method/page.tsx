import { getTranslations, setRequestLocale } from 'next-intl/server';
import { REFERENCES } from '@/lib/references';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

interface Standard {
  title: string;
  text: string;
  refs: number[];
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'method' });
  return buildMetadata({ title: t('title'), description: t('lede'), locale, path: '/method' });
}

export default async function MethodPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'method' });
  const standards = t.raw('standards') as Standard[];

  return (
    <>
      <section className="page-hero wrap">
        <div className="grid">
          <h1 className="t-title">{t('title')}</h1>
          <p className="t-lead">{t('lede')}</p>
        </div>
      </section>

      <section className="wrap" aria-label={t('standardsLabel')}>
        {standards.map((item, i) => (
          <article key={item.title} className="std grid">
            <span className="num">{i + 1}</span>
            <h2 className="t-h2">{item.title}</h2>
            <p>
              {item.text}
              {item.refs.map((n) => (
                <a key={n} className="cite" href={`#ref-${n}`}>
                  [{n}]
                </a>
              ))}
            </p>
          </article>
        ))}
      </section>

      <section className="section wrap on-ink">
        <div className="grid">
          <div className="ai-head">
            <span className="t-label">{t('ai.label')}</span>
            <h2 className="t-title">{t('ai.title')}</h2>
          </div>
          <div className="ai-col">
            <h3 className="t-label">{t('ai.doesLabel')}</h3>
            <ul>
              {(t.raw('ai.does') as string[]).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="ai-col">
            <h3 className="t-label">{t('ai.doesNotLabel')}</h3>
            <ul>
              {(t.raw('ai.doesNot') as string[]).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="refs section wrap">
        <div className="grid">
          <h2 className="t-label">{t('refsLabel')}</h2>
          {/* Citations stay in their published language. */}
          <ol className="refs-list" lang="en">
            {REFERENCES.map((ref, i) => (
              <li key={ref.title} id={`ref-${i + 1}`}>
                <span>
                  {ref.authors} ({ref.year}). {ref.title}. <em>{ref.source}</em>.
                </span>
              </li>
            ))}
          </ol>
          <p className="refs-note">{t('refsNote')}</p>
        </div>
      </section>
    </>
  );
}
