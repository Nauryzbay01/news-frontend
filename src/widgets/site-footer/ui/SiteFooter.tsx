import { env } from '@/shared/config/env';
import { getDictionary } from '@/shared/i18n';
import type { AppLocale } from '@/shared/lib/locale';

type Props = {
  locale: AppLocale;
  siteName?: string;
};

export function SiteFooter({ locale, siteName = env.siteName }: Props) {
  const t = getDictionary(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__brand">{siteName}</div>
      <p className="site-footer__copy">
        © {year} {siteName} — {t.footer.rights}
      </p>
      <nav className="site-footer__nav" aria-label={t.common.footerNavAria}>
        <span>{t.footer.about}</span>
        <span>{t.footer.contact}</span>
        <span>{t.footer.privacy}</span>
      </nav>
    </footer>
  );
}