import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { SERVICE_SLUGS, SITE } from '@/lib/site';

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="foot">
      <div className="foot-grid">
        <p className="foot-brand">{t('footer.statement')}</p>

        <div>
          <h3>{t('footer.sitemap')}</h3>
          <ul>
            <li>
              <Link href="/services">{t('nav.services')}</Link>
            </li>
            <li>
              <Link href="/solutions">{t('nav.solutions')}</Link>
            </li>
            <li>
              <Link href="/platform">{t('nav.platform')}</Link>
            </li>
            <li>
              <Link href="/data-science">{t('nav.method')}</Link>
            </li>
            <li>
              <Link href="/about">{t('nav.about')}</Link>
            </li>
            <li>
              <Link href="/contact">{t('nav.contact')}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>{t('footer.servicesTitle')}</h3>
          <ul>
            {SERVICE_SLUGS.map((slug) => (
              <li key={slug}>
                <Link href={`/services/${slug}`}>{t(`services.items.${slug}.name`)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>{t('footer.contactTitle')}</h3>
          <ul>
            <li>{t('footer.address')}</li>
            <li>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="foot-base">
        <span>{t('footer.copyright')}</span>
        <span>gbnf.kr</span>
      </div>
    </footer>
  );
}
