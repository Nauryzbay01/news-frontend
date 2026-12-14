import Link from "next/link";

import type { CategoryResponse } from "@/entities/category";
import { getCategoryName } from "@/entities/category";
import { LocaleSwitch } from "@/features/locale-switch";
import { env } from "@/shared/config/env";
import { getDictionary } from "@/shared/i18n";
import type { AppLocale } from "@/shared/lib/locale";

type Props = {
  locale: AppLocale;
  categories: CategoryResponse[];
  siteName?: string;
};

export function SiteHeader({
  locale,
  categories,
  siteName = env.siteName,
}: Props) {
  const t = getDictionary(locale);

  return (
    <header className="site-header">
      <div className="site-header__wrapper">
        <div className="site-header__top">
          <Link href={`/${locale}`} className="site-header__logo">
            {siteName}
          </Link>
          <nav
            className="site-header__nav"
            aria-label={t.common.categoriesNavAria}
          >
            <Link href={`/${locale}`} className="site-header__nav-link">
              {t.header.home}
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/${locale}/category/${category.id}`}
                className="site-header__nav-link"
              >
                {getCategoryName(category, locale)}
              </Link>
            ))}
          </nav>
          <div className="site-header__actions">
            <LocaleSwitch current={locale} />
          </div>
        </div>
      </div>
    </header>
  );
}
