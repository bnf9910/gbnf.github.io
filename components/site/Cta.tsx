import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Arrow } from '@/components/site/Arrow';
import { Mesh } from '@/components/site/Mesh';
import { SITE } from '@/lib/site';

/** Closing call to action used at the end of most pages. */
export function Cta() {
  const t = useTranslations();
  return (
    <section className="cta">
      <Mesh />
      <h2>{t('home.cta.title')}</h2>
      <p>{t('home.cta.text')}</p>
      <div className="actions center">
        <Link href="/contact" className="btn big">
          {t('nav.contact')}
          <Arrow />
        </Link>
        <a href={`mailto:${SITE.email}`} className="text-link">
          {SITE.email}
        </a>
      </div>
    </section>
  );
}
