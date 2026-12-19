import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { SITE } from '@/lib/site';

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="ftr on-ink wrap">
      <div className="grid">
        <p className="ftr-brand">{t('footer.statement')}</p>

        <div className="ftr-col">
          <h3>{t('footer.sitemap')}</h3>
          <ul>
            <li>
              <Link href="/services">{t('nav.services')}</Link>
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

        <div className="ftr-col">
          <h3>{t('footer.seoul')}</h3>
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

        <div className="ftr-col">
          <h3>{t('footer.la')}</h3>
          <ul>
            <li>{t('footer.laStatus')}</li>
          </ul>
        </div>
      </div>

      <div className="ftr-base">
        <span>{t('footer.copyright')}</span>
        <span>gbnf.kr</span>
      </div>
    </footer>
  );
}
