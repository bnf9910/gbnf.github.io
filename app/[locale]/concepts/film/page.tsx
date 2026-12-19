import Image from 'next/image';
import { Bodoni_Moda } from 'next/font/google';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { LoopVideo } from '@/components/site/LoopVideo';
import { Switcher } from '@/components/concepts/Switcher';
import { BACK, FRONT, SITE } from '@/lib/site';
import garden from '@/public/media/studio-garden.jpg';
import terrace from '@/public/media/studio-terrace.jpg';
import './film.css';

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-bodoni',
});

export const metadata = { title: 'Design B · Film', robots: { index: false } };

type Props = { params: Promise<{ locale: string }> };

const ROMAN = ['i', 'ii', 'iii'];

export default async function FilmConcept({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const items = t.raw('home.method.items') as Array<{ title: string; text: string }>;

  return (
    <div className={`concept film ${bodoni.variable}`}>
      <Switcher current="film" />

      {/* HERO — full-bleed film */}
      <section className="film-hero">
        <LoopVideo className="film-video" src="/media/studio-loop.mp4" poster="/media/studio-loop.jpg" />
        <header className="film-bar">
          <nav>
            <Link href="/services">{t('nav.services')}</Link>
            <Link href="/platform">{t('nav.platform')}</Link>
            <Link href="/data-science">{t('nav.method')}</Link>
            <Link href="/about">{t('nav.about')}</Link>
          </nav>
          <Link href="/" className="film-logo">
            B&amp;F
          </Link>
          <nav className="right">
            <Link href="/contact">{t('nav.contact')}</Link>
          </nav>
        </header>

        <div className="film-center">
          <h1 className="film-title">
            <span>{t('home.hero.line1')}</span>
            <em>{t('home.hero.line2')}</em>
          </h1>
          <p className="film-lede">{t('home.hero.lede')}</p>
          <Link href="/contact" className="film-link">
            {t('home.hero.cta')}
          </Link>
        </div>

        <div className="film-foot">
          <span>{t('footer.seoul')}</span>
          <span>Back &amp; Front</span>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="film-statement">
        <p>{t('home.intro.text')}</p>
      </section>

      {/* FRONT / BACK — two tall plates */}
      <section className="film-plates">
        <article className="plate">
          <Image src={garden} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
          <div className="plate-body">
            <h2>
              <em>{t('home.front.word')}</em>
            </h2>
            <p>{t('home.front.sub')}</p>
            <ul>
              {FRONT.map((slug) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`}>{t(`services.items.${slug}.name`)}</Link>
                </li>
              ))}
            </ul>
          </div>
        </article>
        <article className="plate">
          <Image src={terrace} alt="" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" />
          <div className="plate-body">
            <h2>
              <em>{t('home.back.word')}</em>
            </h2>
            <p>{t('home.back.sub')}</p>
            <ul>
              {BACK.map((slug) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`}>{t(`services.items.${slug}.name`)}</Link>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>

      {/* METHOD */}
      <section className="film-method">
        <div className="film-method-head">
          <h2>
            <em>{t('home.method.title')}</em>
          </h2>
          <p>{t('home.method.lede')}</p>
          <Link href="/data-science" className="film-link dark">
            {t('home.method.link')}
          </Link>
        </div>
        <ol>
          {items.map((item, i) => (
            <li key={item.title}>
              <span>{ROMAN[i]}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CONTACT */}
      <section className="film-cta">
        <p>{t('home.cta.text')}</p>
        <h2>
          <Link href="/contact">
            <em>{t('home.cta.title')}</em>
          </Link>
        </h2>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <div className="film-base">
          <span>{t('footer.copyright')}</span>
          <span>{t('footer.address')}</span>
        </div>
      </section>
    </div>
  );
}
