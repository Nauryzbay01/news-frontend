import { getCategories, sortCategories } from "@/entities/category";
import { env } from "@/shared/config/env";
import type { AppLocale } from "@/shared/lib/locale";
import { SiteFooter } from "@/widgets/site-footer";
import { SiteHeader } from "@/widgets/site-header";
import { TopInfoBar } from "@/widgets/top-info-bar";

type Props = {
  locale: AppLocale;
  children: React.ReactNode;
};

/** Общая шапка и подвал для всех публичных страниц локали */
export async function SiteChrome({ locale, children }: Props) {
  const categories = sortCategories(await getCategories());

  return (
    <>
      <TopInfoBar locale={locale} />
      <SiteHeader
        locale={locale}
        categories={categories}
        siteName={env.siteName}
      />

      {children}
      <div className="site-shell">
        <SiteFooter locale={locale} siteName={env.siteName} />
      </div>
    </>
  );
}
