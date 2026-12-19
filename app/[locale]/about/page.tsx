import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Arrow } from '@/components/site/Arrow';
import { Cta } from '@/components/site/Cta';
import { Mesh } from '@/components/site/Mesh';
import { PhotoRow } from '@/components/site/PhotoRow';
import { SeoulMap } from '@/components/site/SeoulMap';
import { SITE } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';
import workspace from '@/public/media/studio-workspace.jpg';
import garden from '@/public/media/studio-garden.jpg';

type Props = { params: Promise<{ locale: string }> };

/** Opens the studio address as a search in Google Maps. */
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region}`,
)}`;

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
        <PhotoRow
          priority
          photos={[
            { src: workspace, alt: t('home.studio.alt.workspace') },
            { src: garden, alt: t('home.studio.alt.garden') },
          ]}
        />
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
        <div className="split">
          <div>
            <span className="kicker">{t('about.placesLabel')}</span>
            <h2 className="h2">{t('about.seoul')}</h2>
            <div className="lead">
              <p>{t('contact.address')}</p>
              <p>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </div>
            <a className="text-link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              {t('about.mapLink')}
              <Arrow />
            </a>
          </div>
          <SeoulMap caption={t('about.mapCaption')} pinLabel={t('about.mapPin')} />
        </div>
      </section>

      <Cta />
    </>
  );
}
