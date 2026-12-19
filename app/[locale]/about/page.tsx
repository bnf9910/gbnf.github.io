import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Cta } from '@/components/site/Cta';
import { Mesh } from '@/components/site/Mesh';
import { SITE } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';
import workspace from '@/public/media/studio-workspace.jpg';
import garden from '@/public/media/studio-garden.jpg';
import terrace from '@/public/media/studio-terrace.jpg';
import wall from '@/public/media/studio-wall.jpg';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({ title: t('nav.about'), description: t('about.lede'), locale, path: '/about' });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const principles = t.raw('about.principles') as Array<{ title: string; text: string }>;

  return (
    <>
      <section className="page-hero">
        <Mesh />
        <h1 className="h1">{t('about.title')}</h1>
        <p className="lead">{t('about.lede')}</p>
      </section>

      <section className="section">
        <div className="photos">
          <figure className="photo a">
            <Image src={workspace} alt={t('home.studio.alt.workspace')} sizes="(max-width: 980px) 100vw, 58vw" placeholder="blur" priority />
          </figure>
          <figure className="photo b">
            <Image src={garden} alt={t('home.studio.alt.garden')} sizes="(max-width: 980px) 100vw, 42vw" placeholder="blur" />
          </figure>
        </div>
      </section>

      <section className="section tint">
        <div className="head" style={{ marginBottom: 0 }}>
          <div>
            <span className="kicker">{t('about.nameLabel')}</span>
            <h2 className="h1">{t('about.nameTitle')}</h2>
          </div>
          <p className="note">{t('about.nameText')}</p>
        </div>
      </section>

      <section className="section dark">
        <div className="head">
          <div>
            <span className="kicker">{t('about.principlesLabel')}</span>
            <h2 className="h2">{t('about.principlesTitle')}</h2>
          </div>
        </div>
        <div className="cards c2">
          {principles.map((p, i) => (
            <div key={p.title} className="card">
              <span className="num">{i + 1}</span>
              <h3 className="h3">{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="head">
          <div>
            <span className="kicker">{t('about.placesLabel')}</span>
            <h2 className="h2">{t('about.seoul')}</h2>
          </div>
          <div className="lead">
            <p>{t('contact.address')}</p>
            <p>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </div>
        </div>
        <div className="photos">
          <figure className="photo c">
            <Image src={terrace} alt={t('home.studio.alt.terrace')} sizes="(max-width: 980px) 50vw, 33vw" placeholder="blur" />
          </figure>
          <figure className="photo d">
            <Image src={wall} alt={t('home.studio.alt.wall')} sizes="(max-width: 980px) 100vw, 66vw" placeholder="blur" />
          </figure>
        </div>
      </section>

      <Cta />
    </>
  );
}
