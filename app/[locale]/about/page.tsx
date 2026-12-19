import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SITE } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';
import workspace from '@/public/media/studio-workspace.jpg';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({
    title: t('nav.about'),
    description: t('about.lede'),
    locale,
    path: '/about',
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const principles = t.raw('about.principles') as Array<{ title: string; text: string }>;

  return (
    <>
      <section className="page-hero wrap">
        <div className="grid">
          <h1 className="t-title">{t('about.title')}</h1>
          <p className="t-lead">{t('about.lede')}</p>
        </div>
      </section>

      <figure className="ph" style={{ aspectRatio: '16 / 8' }}>
        <Image src={workspace} alt={t('home.studio.alt.workspace')} sizes="100vw" placeholder="blur" priority />
      </figure>

      <section className="name section wrap">
        <div className="grid">
          <p className="t-label">{t('about.nameLabel')}</p>
          <div className="name-body">
            <h2 className="t-title">{t('about.nameTitle')}</h2>
            <p className="t-lead">{t('about.nameText')}</p>
          </div>
        </div>
      </section>

      <section className="section wrap on-ink">
        <div className="grid">
          <h2 className="prin-head t-label">{t('about.principlesLabel')}</h2>
          {principles.map((p) => (
            <div key={p.title} className="prin">
              <h3 className="t-h2">{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="places section wrap">
        <div className="grid">
          <h2 className="t-label">{t('about.placesLabel')}</h2>
          <div className="place">
            <h3 className="t-h3">{t('about.seoul')}</h3>
            <p>{t('contact.address')}</p>
            <p>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </div>
          <div className="place">
            <h3 className="t-h3">{t('about.la')}</h3>
            <p className="muted">{t('about.laStatus')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
