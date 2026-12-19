import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/site/ContactForm';
import { SITE } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return buildMetadata({
    title: t('nav.contact'),
    description: t('contact.lede'),
    locale,
    path: '/contact',
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });

  return (
    <>
      <section className="page-hero wrap">
        <div className="grid">
          <h1 className="t-title">{t('title')}</h1>
          <p className="t-lead">{t('lede')}</p>
        </div>
      </section>

      <section className="section wrap rule">
        <div className="grid">
          <div className="contact-info">
            <dl>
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
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
