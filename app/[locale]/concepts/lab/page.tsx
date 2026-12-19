import { IBM_Plex_Mono, Newsreader } from 'next/font/google';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Switcher } from '@/components/concepts/Switcher';
import { REFERENCES } from '@/lib/references';
import { BACK, FRONT, SITE, groupOf, SERVICE_SLUGS } from '@/lib/site';
import './lab.css';

const serif = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-newsreader',
});
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
});

export const metadata = { title: 'Design C · Lab', robots: { index: false } };

type Props = { params: Promise<{ locale: string }> };

/* --------------------------------------------------------------------------
   Fig. 1 — two groups of points. Generated from a fixed seed: an illustration
   of the idea of a comparison group, labelled as such in the caption.
   -------------------------------------------------------------------------- */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
const rnd = seeded(7);
const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) / 2; // roughly -1..1

const PLOT = { top: 36, bottom: 428, left: 64 };
const yOf = (v: number) => PLOT.bottom - v * (PLOT.bottom - PLOT.top);

function group(cx: number, mean: number, n: number) {
  const pts = Array.from({ length: n }, () => ({
    x: cx + (rnd() - 0.5) * 104,
    v: Math.min(0.97, Math.max(0.04, mean + gauss() * 0.62)),
  }));
  const avg = pts.reduce((a, p) => a + p.v, 0) / n;
  return { cx, pts, avg };
}
const A = group(168, 0.36, 36);
const B = group(318, 0.58, 36);
const GAP_X = 408;

/** Which reference numbers back each of the three home-page standards. */
const CITES = [[1], [2, 3], [6]];
const SHOWN_REFS = [1, 2, 3, 6];

export default async function LabConcept({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const items = t.raw('home.method.items') as Array<{ title: string; text: string }>;

  return (
    <div className={`concept lab ${serif.variable} ${mono.variable}`}>
      <Switcher current="lab" />

      <header className="lab-bar">
        <Link href="/" className="lab-logo">
          B&amp;F
        </Link>
        <nav>
          <Link href="/services">{t('nav.services')}</Link>
          <Link href="/platform">{t('nav.platform')}</Link>
          <Link href="/data-science">{t('nav.method')}</Link>
          <Link href="/about">{t('nav.about')}</Link>
          <Link href="/contact">{t('nav.contact')}</Link>
        </nav>
        <span className="lab-place">{t('footer.seoul')}</span>
      </header>

      {/* HERO */}
      <section className="lab-hero">
        <div className="lab-hero-text">
          <h1>
            {t('home.hero.line1')}
            <br />
            <em>{t('home.hero.line2')}</em>
          </h1>
          <div className="lab-abstract">
            <span>{t('lab.abstract')}</span>
            <p>{t('home.hero.lede')}</p>
          </div>
          <div className="lab-actions">
            <Link href="/contact">{t('home.hero.cta')}</Link>
            <Link href="/data-science">{t('home.hero.secondary')}</Link>
          </div>
        </div>

        <figure className="lab-fig">
          <svg viewBox="0 0 480 470" role="img" aria-label={t('lab.figCaption')}>
            {/* axes */}
            <line className="axis" x1={PLOT.left} y1={PLOT.top - 12} x2={PLOT.left} y2={PLOT.bottom} />
            <line className="axis" x1={PLOT.left} y1={PLOT.bottom} x2="460" y2={PLOT.bottom} />
            <text className="lbl" x="18" y={PLOT.top + 150} transform={`rotate(-90 18 ${PLOT.top + 150})`}>
              {t('lab.axisY')}
            </text>
            <text className="lbl" x={A.cx} y="454" textAnchor="middle">
              {t('lab.groupA')}
            </text>
            <text className="lbl blue" x={B.cx} y="454" textAnchor="middle">
              {t('lab.groupB')}
            </text>

            {/* points */}
            {A.pts.map((p, i) => (
              <circle key={`a${i}`} className="pt" cx={p.x.toFixed(1)} cy={yOf(p.v).toFixed(1)} r="4" style={{ animationDelay: `${0.3 + i * 0.03}s` }} />
            ))}
            {B.pts.map((p, i) => (
              <circle key={`b${i}`} className="pt blue" cx={p.x.toFixed(1)} cy={yOf(p.v).toFixed(1)} r="4" style={{ animationDelay: `${0.5 + i * 0.03}s` }} />
            ))}

            {/* averages */}
            <line className="mean" pathLength={1} x1={A.cx - 62} y1={yOf(A.avg)} x2={A.cx + 62} y2={yOf(A.avg)} />
            <line className="mean blue" pathLength={1} x1={B.cx - 62} y1={yOf(B.avg)} x2={B.cx + 62} y2={yOf(B.avg)} />
            <line className="guide" x1={A.cx + 62} y1={yOf(A.avg)} x2={GAP_X} y2={yOf(A.avg)} />

            {/* the gap */}
            <g className="gap">
              <line x1={GAP_X} y1={yOf(A.avg)} x2={GAP_X} y2={yOf(B.avg)} />
              <line x1={GAP_X - 6} y1={yOf(A.avg)} x2={GAP_X + 6} y2={yOf(A.avg)} />
              <line x1={GAP_X - 6} y1={yOf(B.avg)} x2={GAP_X + 6} y2={yOf(B.avg)} />
              <text
                className="lbl blue"
                x={GAP_X + 22}
                y={(yOf(A.avg) + yOf(B.avg)) / 2}
                textAnchor="middle"
                transform={`rotate(-90 ${GAP_X + 22} ${(yOf(A.avg) + yOf(B.avg)) / 2})`}
              >
                {t('lab.effect')}
              </text>
            </g>
          </svg>
          <figcaption>
            <b>{t('lab.figLabel')}</b> {t('lab.figCaption')}
          </figcaption>
        </figure>
      </section>

      {/* 1 */}
      <section className="lab-sec">
        <h2>
          <span>1</span>
          {t('lab.s1')}
        </h2>
        <p className="lab-cols">{t('home.intro.text')}</p>
      </section>

      {/* 2 */}
      <section className="lab-sec">
        <h2>
          <span>2</span>
          {t('lab.s2')}
        </h2>
        <div className="lab-table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('lab.colSide')}</th>
                <th>{t('lab.colService')}</th>
                <th>{t('lab.colMeasure')}</th>
              </tr>
            </thead>
            <tbody>
              {SERVICE_SLUGS.map((slug) => (
                <tr key={slug}>
                  <td className="side">{groupOf(slug) === 'front' ? t('home.front.word') : t('home.back.word')}</td>
                  <td className="name">
                    <Link href={`/services/${slug}`}>{t(`services.items.${slug}.name`)}</Link>
                  </td>
                  <td>{t(`services.items.${slug}.measure`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="lab-note">
          {t('home.front.word')} ({FRONT.length}): {t('home.front.sub')} {t('home.back.word')} ({BACK.length}): {t('home.back.sub')}
        </p>
      </section>

      {/* 3 */}
      <section className="lab-sec">
        <h2>
          <span>3</span>
          {t('home.method.title')}
        </h2>
        <p className="lab-lede">{t('home.method.lede')}</p>
        <ol className="lab-std">
          {items.map((item, i) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>
                {item.text}{' '}
                {CITES[i].map((n) => (
                  <a key={n} href={`#lab-ref-${n}`} className="cite">
                    [{n}]
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ol>
        <div className="lab-refs">
          <h3>{t('lab.refs')}</h3>
          <ol lang="en">
            {SHOWN_REFS.map((n) => {
              const ref = REFERENCES[n - 1];
              return (
                <li key={n} id={`lab-ref-${n}`}>
                  <span>[{n}]</span>
                  <span>
                    {ref.authors} ({ref.year}). {ref.title}. <em>{ref.source}</em>.
                  </span>
                </li>
              );
            })}
          </ol>
          <Link href="/data-science" className="lab-more">
            {t('home.method.link')} →
          </Link>
        </div>
      </section>

      {/* 4 */}
      <section className="lab-sec lab-corr">
        <h2>
          <span>4</span>
          {t('lab.s4')}
        </h2>
        <p className="lab-big">
          <Link href="/contact">{t('home.cta.title')} →</Link>
        </p>
        <p className="lab-lede">{t('home.cta.text')}</p>
        <dl>
          <div>
            <dt>{t('contact.emailLabel')}</dt>
            <dd>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </dd>
          </div>
          <div>
            <dt>{t('contact.phoneLabel')}</dt>
            <dd>{SITE.phone}</dd>
          </div>
          <div>
            <dt>{t('contact.addressLabel')}</dt>
            <dd>{t('contact.address')}</dd>
          </div>
        </dl>
        <p className="lab-base">{t('footer.copyright')}</p>
      </section>
    </div>
  );
}
