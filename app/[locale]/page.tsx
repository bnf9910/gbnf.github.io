import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { PlatformMock } from '@/components/site/PlatformMock';
import { BACK, FRONT, SITE } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';
import workspace from '@/public/media/studio-workspace.jpg';
import garden from '@/public/media/studio-garden.jpg';
import terrace from '@/public/media/studio-terrace.jpg';
import room from '@/public/media/studio-room.jpg';
import wall from '@/public/media/studio-wall.jpg';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({ title: t('title'), description: t('description'), locale });
}

/* --------------------------------------------------------------------------
   Hero bars. Values are generated from a fixed seed so the server and the
   browser render the same chart. They are a graphic, not reported figures.
   -------------------------------------------------------------------------- */
const BAR_COUNT = 28;
const THRESHOLD = 0.62;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const BARS = (() => {
  const rnd = seeded(20261219);
  return Array.from({ length: BAR_COUNT }, (_, i) => {
    const x = i / (BAR_COUNT - 1);
    // Settled state: sorted low to high along a gentle curve.
    const h = 0.1 + 0.76 * Math.pow(x, 1.7) + (rnd() - 0.5) * 0.012;
    const noise = Array.from({ length: 4 }, () => 0.08 + rnd() * 0.8);
    return { i, h, noise, cut: h > THRESHOLD ? THRESHOLD / h : null };
  });
})();

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tAll = await getTranslations({ locale });
  const t = (key: string) => (key.startsWith('platform.') ? tAll(key) : tAll(`home.${key}`));
  const s = await getTranslations({ locale, namespace: 'services.items' });

  const noise = tAll.raw('home.hero.noise') as string[];
  const methodItems = tAll.raw('home.method.items') as Array<{ title: string; text: string }>;

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bars" aria-hidden="true">
          {BARS.map((b) => (
            <span
              key={b.i}
              className={`bar${b.cut ? ' is-signal' : ''}`}
              style={
                {
                  '--i': b.i,
                  '--h': b.h.toFixed(4),
                  '--n1': b.noise[0].toFixed(3),
                  '--n2': b.noise[1].toFixed(3),
                  '--n3': b.noise[2].toFixed(3),
                  '--n4': b.noise[3].toFixed(3),
                  ...(b.cut ? { '--cut': `${(b.cut * 100).toFixed(2)}%` } : {}),
                } as React.CSSProperties
              }
            />
          ))}
          <span className="hero-line" style={{ '--t': `${THRESHOLD * 100}%` } as React.CSSProperties} />
        </div>

        <div className="hero-inner">
          <div className="hero-head">
            <p className="hero-noise t-display" aria-hidden="true">
              {noise.map((word, n) => (
                <span key={word} style={{ '--n': n } as React.CSSProperties}>
                  {word}
                </span>
              ))}
            </p>
            <h1 className="hero-title t-display">
              <span className="l1">{t('hero.line1')}</span>
              <span className="l2">{t('hero.line2')}</span>
            </h1>
          </div>

          <div className="hero-foot">
            <p className="t-lead">{t('hero.lede')}</p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-paper">
                {t('hero.cta')}
                <Arrow />
              </Link>
              <Link href="/data-science" className="btn btn-line">
                {t('hero.secondary')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BACK & FRONT — the name */}
      <section className="intro section wrap">
        <div className="grid">
          <p className="t-label">{t('intro.label')}</p>
          <p className="t-big">{t('intro.text')}</p>
        </div>
      </section>

      {/* FRONT / BACK */}
      <section className="fb rule">
        <div className="fb-col">
          <h2 className="fb-word">{t('front.word')}</h2>
          <p className="fb-sub t-lead">{t('front.sub')}</p>
          <div className="rows">
            {FRONT.map((slug) => (
              <Link key={slug} href={`/services/${slug}`}>
                {s(`${slug}.name`)}
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
        <div className="fb-col on-ink">
          <h2 className="fb-word">{t('back.word')}</h2>
          <p className="fb-sub t-lead">{t('back.sub')}</p>
          <div className="rows">
            {BACK.map((slug) => (
              <Link key={slug} href={`/services/${slug}`}>
                {s(`${slug}.name`)}
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM */}
      <section className="plat section wrap">
        <div className="grid">
          <div className="plat-head">
            <p className="t-label">
              <span className="dot" />
              {t('platform.homeLabel')} · {t('platform.status')}
            </p>
            <h2 className="t-h2">{t('platform.homeTitle')}</h2>
            <p className="t-lead">{t('platform.homeText')}</p>
            <Link href="/platform" className="link">
              {t('platform.homeLink')}
              <Arrow />
            </Link>
          </div>
          <div className="plat-mock">
            <PlatformMock caption={t('platform.illustration')} />
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section className="section wrap">
        <div className="grid">
          <div className="mt-head">
            <h2 className="t-title">{t('method.title')}</h2>
            <p className="t-lead">{t('method.lede')}</p>
            <Link href="/data-science" className="link">
              {t('method.link')}
              <Arrow />
            </Link>
          </div>
          <ol className="mt-list">
            {methodItems.map((item, i) => (
              <li key={item.title} className="mt-item">
                <span className="num">{i + 1}</span>
                <div>
                  <h3 className="t-h3">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* STUDIO */}
      <section className="section wrap rule">
        <div className="grid">
          <div className="studio-head">
            <p className="t-label">{t('studio.label')}</p>
            <h2 className="t-h2">{t('studio.title')}</h2>
          </div>
          <figure className="ph ph-a">
            <Image src={workspace} alt={t('studio.alt.workspace')} sizes="(max-width: 900px) 100vw, 66vw" placeholder="blur" />
          </figure>
          <figure className="ph ph-b">
            <Image src={garden} alt={t('studio.alt.garden')} sizes="(max-width: 900px) 100vw, 33vw" placeholder="blur" />
          </figure>
          <div className="studio-text">
            <p className="t-lead">{t('studio.text')}</p>
            <Link href="/about" className="link">
              {t('studio.link')}
              <Arrow />
            </Link>
          </div>
          <figure className="ph ph-c">
            <Image src={terrace} alt={t('studio.alt.terrace')} sizes="(max-width: 900px) 50vw, 33vw" placeholder="blur" />
          </figure>
          <figure className="ph ph-d">
            <Image src={room} alt={t('studio.alt.room')} sizes="(max-width: 900px) 50vw, 25vw" placeholder="blur" />
          </figure>
        </div>
      </section>

      {/* WHERE WE STARTED */}
      <figure className="ph band">
        <Image src={wall} alt={t('roots.alt')} sizes="100vw" placeholder="blur" />
      </figure>
      <section className="roots section wrap">
        <div className="grid">
          <p className="t-label">{t('roots.label')}</p>
          <div className="roots-body">
            <h2 className="t-h2">{t('roots.title')}</h2>
            <p className="t-lead">{t('roots.text')}</p>
          </div>
        </div>
      </section>

      {/* VENTURES */}
      <section className="ventures section wrap">
        <div className="grid">
          <p className="status">{t('ventures.status')}</p>
          <div className="ventures-body">
            <h2 className="t-h2">{t('ventures.title')}</h2>
            <p className="t-lead">{t('ventures.text')}</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="cta on-ink wrap">
        <h2 className="t-display">
          <Link href="/contact" className="cta-link">
            {t('cta.title')}
            <Arrow />
          </Link>
        </h2>
        <div className="cta-foot">
          <p className="t-lead">{t('cta.text')}</p>
          <a className="t-lead" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </div>
      </section>
    </>
  );
}
