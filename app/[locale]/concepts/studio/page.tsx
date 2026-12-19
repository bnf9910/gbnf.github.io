import Image from 'next/image';
import { Fraunces } from 'next/font/google';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { ServiceGlyph } from '@/components/site/ServiceGlyph';
import { Switcher } from '@/components/concepts/Switcher';
import { SERVICE_SLUGS, SITE, groupOf } from '@/lib/site';
import workspace from '@/public/media/studio-workspace.jpg';
import garden from '@/public/media/studio-garden.jpg';
import terrace from '@/public/media/studio-terrace.jpg';
import room from '@/public/media/studio-room.jpg';
import wall from '@/public/media/studio-wall.jpg';
import './studio.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz', 'SOFT'],
  display: 'swap',
  variable: '--font-fraunces',
});

export const metadata = { title: 'Design F · Studio', robots: { index: false } };

type Props = { params: Promise<{ locale: string }> };

const PHOTOS = [
  { key: 'workspace', src: workspace },
  { key: 'garden', src: garden },
  { key: 'terrace', src: terrace },
  { key: 'wall', src: wall },
] as const;

export default async function StudioConcept({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const items = t.raw('home.method.items') as Array<{ title: string; text: string }>;

  // Split the intro into sentences so small pictures can sit between them.
  const sentences = t('home.intro.text').split(/(?<=[.])\s+/);
  const pills = [garden, workspace, terrace];

  return (
    <div className={`concept stu ${fraunces.variable}`}>
      <Switcher current="studio" />

      <header className="stu-bar">
        <Link href="/" className="stu-logo">
          B&amp;F
        </Link>
        <nav>
          <Link href="/services">{t('nav.services')}</Link>
          <Link href="/platform">{t('nav.platform')}</Link>
          <Link href="/data-science">{t('nav.method')}</Link>
          <Link href="/about">{t('nav.about')}</Link>
          <Link href="/contact" className="is-cta">
            {t('nav.contact')}
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <section className="stu-hero">
        <h1>
          <span>{t('home.hero.line1')}</span>
          <span>
            <em>{t('home.hero.line2')}</em>
          </span>
        </h1>
        <div className="stu-hero-foot">
          <p>{t('home.hero.lede')}</p>
          <Link href="/contact" className="stu-link">
            {t('home.hero.cta')}
            <Arrow />
          </Link>
        </div>
      </section>

      {/* MOSAIC — services as designed tiles, mixed with the studio */}
      <section className="stu-mosaic" aria-label={t('nav.services')}>
        {PHOTOS.map((p, i) => (
          <figure key={p.key} className={`tile photo p-${p.key}`} style={{ '--d': i * 2 } as React.CSSProperties}>
            <Image src={p.src} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
          </figure>
        ))}
        {SERVICE_SLUGS.map((slug, i) => (
          <Link key={slug} href={`/services/${slug}`} className={`tile svc s-${slug}`} style={{ '--d': i + 1 } as React.CSSProperties}>
            <span className="tile-kicker">
              {groupOf(slug) === 'front' ? t('home.front.word') : t('home.back.word')}
            </span>
            <ServiceGlyph slug={slug} />
            <h2>{t(`services.items.${slug}.name`)}</h2>
          </Link>
        ))}
      </section>

      {/* STATEMENT */}
      <section className="stu-statement">
        <p>
          {sentences.map((sentence, i) => (
            <span key={i}>
              {sentence}{' '}
              {pills[i] && (
                <span className="stu-pill">
                  <Image src={pills[i]} alt="" sizes="160px" />
                </span>
              )}{' '}
            </span>
          ))}
        </p>
      </section>

      {/* DATA SCIENCE */}
      <section className="stu-method">
        <div className="stu-method-head">
          <h2>
            <em>{t('home.method.title')}</em>
          </h2>
          <p>{t('home.method.lede')}</p>
          <Link href="/data-science" className="stu-link">
            {t('home.method.link')}
            <Arrow />
          </Link>
        </div>
        <ol>
          {items.map((item, i) => (
            <li key={item.title}>
              <span className="stu-num">{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* REEL */}
      <div className="stu-reel" aria-hidden="true">
        <div className="stu-reel-track">
          {[0, 1].map((n) => (
            <span key={n}>
              {[workspace, garden, wall, terrace, room].map((src, i) => (
                <Image key={i} src={src} alt="" sizes="40vw" />
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* CONTACT */}
      <footer className="stu-foot">
        <div className="stu-foot-top">
          <h2>
            <Link href="/contact">
              <em>{t('home.cta.title')}</em>
              <Arrow />
            </Link>
          </h2>
          <div>
            <p>{t('home.cta.text')}</p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <p className="dim">{t('footer.address')}</p>
          </div>
        </div>
        <p className="stu-wordmark" aria-hidden="true">
          B&amp;F
        </p>
      </footer>
    </div>
  );
}
