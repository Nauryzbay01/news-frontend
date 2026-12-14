import Link from 'next/link';

import { getDictionary } from '@/shared/i18n';
import { localeLabels, locales, type AppLocale } from '@/shared/lib/locale';

type Props = {
  current: AppLocale;
};

export function LocaleSwitch({ current }: Props) {
  const t = getDictionary(current);

  return (
    <nav className="locale-switch" aria-label={t.common.localeSwitchAria}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}`}
          className={
            locale === current
              ? 'locale-switch__link locale-switch__link--active'
              : 'locale-switch__link'
          }
          hrefLang={locale}
        >
          {localeLabels[locale]}
        </Link>
      ))}
    </nav>
  );
}