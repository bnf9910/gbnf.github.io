import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { LoopVideo } from '@/components/site/LoopVideo';
import { Arrow } from '@/components/site/Arrow';
import { Switcher } from '@/components/concepts/Switcher';
import { BACK, FRONT, SERVICE_SLUGS, SITE } from '@/lib/site';
import './poster.css';

export const metadata = { title: 'Design D · Poster', robots: { index: false } };

type Props = { params: Promise<{ locale: string }> };

export default async function PosterConcept({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const items = t.raw('home.method.items') as Array<{ title: string; text: string }>;
  const names = SERVICE_SLUGS.map((slug) => t(`services.items.${slug}.name`));
  const badge = `${t('home.method.title')} ✳ `.repeat(2);

  return (
    <div className="concept poster">
      <Switcher current="poster" />

      {/* HERO */}
      <section className="po-hero">
        <header className="po-bar">
          <Link href="/" className="po-logo">
            B&amp;F
          </Link>
          <nav>
            <Link href="/services">{t('nav.services')}</Link>
            <Link href="/platform">{t('nav.platform')}</Link>
            <Link href="/data-science">{t('nav.method')}</Link>
            <Link href="/about">{t('nav.about')}</Link>
          </nav>
          <Link href="/contact" className="po-pill lemon">
            {t('nav.contact')}
          </Link>
        </header>

        <div className="po-stage">
          <div className="po-window">
            <LoopVideo src="/media/studio-loop.mp4" poster="/media/studio-loop.jpg" />
            <svg className="po-badge" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="100" />
              <path id="po-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" fill="none" />
              <text>
                <textPath href="#po-ring" textLength="452" lengthAdjust="spacing">
                  {badge}
                </textPath>
              </text>
              <path className="star" d="M100 70 L108 92 L130 100 L108 108 L100 130 L92 108 L70 100 L92 92 Z" />
            </svg>
          </div>
          <h1 className="po-title">
            <span>{t('home.hero.line1')}</span>
            <span>{t('home.hero.line2')}</span>
          </h1>
        </div>

        <div className="po-foot">
          <p>{t('home.hero.lede')}</p>
          <Link href="/contact" className="po-pill lemon big">
            {t('home.hero.cta')}
            <Arrow />
          </Link>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="po-marquee" aria-hidden="true">
        <div className="po-track">
          {[0, 1].map((n) => (
            <span key={n}>
              {names.map((name) => (
                <i key={name}>{name}</i>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* FRONT / BACK */}
      <section className="po-cards">
        <p className="po-intro">{t('home.intro.text')}</p>
        <article className="po-card lemon">
          <h2>{t('home.front.word')}</h2>
          <p>{t('home.front.sub')}</p>
          <ul>
            {FRONT.map((slug) => (
              <li key={slug}>
                <Link href={`/services/${slug}`}>{t(`services.items.${slug}.name`)}</Link>
              </li>
            ))}
          </ul>
        </article>
        <article className="po-card black">
          <h2>{t('home.back.word')}</h2>
          <p>{t('home.back.sub')}</p>
          <ul>
            {BACK.map((slug) => (
              <li key={slug}>
                <Link href={`/services/${slug}`}>{t(`services.items.${slug}.name`)}</Link>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* METHOD */}
      <section className="po-method">
        <h2 className="po-h2">{t('home.method.title')}</h2>
        <p className="po-lede">{t('home.method.lede')}</p>
        <ol>
          {items.map((item, i) => (
            <li key={item.title}>
              <span>{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/data-science" className="po-pill white">
          {t('home.method.link')}
          <Arrow />
        </Link>
      </section>

      {/* CONTACT */}
      <section className="po-cta">
        <h2 className="po-h2">
          <Link href="/contact">
            {t('home.cta.title')}
            <Arrow />
          </Link>
        </h2>
        <div className="po-cta-foot">
          <p>{t('home.cta.text')}</p>
          <a href={`mailto:${SITE.email}`} className="po-pill black">
            {SITE.email}
          </a>
        </div>
        <p className="po-base">
          {t('footer.copyright')} · {t('footer.address')}
        </p>
      </section>
    </div>
  );
}
