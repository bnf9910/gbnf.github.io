import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/site/ContactForm';
import { Mesh } from '@/components/site/Mesh';
import { SITE } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({ title: t('nav.contact'), description: t('contact.lede'), locale, path: '/contact' });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });

  return (
    <>
      <section className="page-hero">
        <Mesh />
        <h1 className="h1">{t('title')}</h1>
        <p className="lead">{t('lede')}</p>
      </section>

      <section className="section tint">
        <div className="contact-grid">
          <dl className="contact-info">
            <div>
              <dt>{t('emailLabel')}</dt>
              <dd>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
            <div>
              <dt>{t('phoneLabel')}</dt>
              <dd>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </dd>
            </div>
            <div>
              <dt>{t('addressLabel')}</dt>
              <dd>{t('address')}</dd>
            </div>
          </dl>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
