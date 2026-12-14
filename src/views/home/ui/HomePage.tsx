import Link from "next/link";

import { getDictionary } from "@/shared/i18n";
import type { AppLocale } from "@/shared/lib/locale";
import { CategoryNewsSection } from "@/widgets/category-news-section";
import { RecentNewsBlock } from "@/widgets/recent-news-block";
import { TrendingBar } from "@/widgets/trending-bar";

import { loadHomePageData } from "../model/load-home-page-data";

type Props = {
  locale: AppLocale;
};

export async function HomePage({ locale }: Props) {
  const t = getDictionary(locale);
  const data = await loadHomePageData(locale);

  return (
    <>
      <div className="trending-bar-bleed">
        <TrendingBar
          items={data.trending}
          locale={locale}
          title={t.common.trending}
        />
      </div>
      <div className="site-shell">
        <main className="site-main">
          {data.allNews.length === 0 ? (
            <p className="site-empty-hint" role="status">
              {data.alternateLocaleWithNews
                ? t.home.emptyTryOtherLocale
                : t.home.emptyNoNews}
              {data.alternateLocaleWithNews ? (
                <Link
                  href={`/${data.alternateLocaleWithNews}`}
                  className="site-empty-hint__link"
                >
                  /{data.alternateLocaleWithNews}
                </Link>
              ) : null}
            </p>
          ) : null}
          <RecentNewsBlock
            locale={locale}
            title={t.home.recentTitle}
            moreHref={`/${locale}/latest`}
            moreLabel={t.common.all}
            main={data.recentMain}
            aside={data.recentAside}
            subgrid={data.recentSubgrid}
            categoriesById={data.categoriesById}
          />
          {data.sections.map(({ category, items }, index) => (
            <CategoryNewsSection
              key={category.id}
              category={category}
              items={items}
              locale={locale}
              allLabel={t.common.all}
              variant={index % 2 === 1 ? "cards-row" : "featured-list"}
            />
          ))}
        </main>
      </div>
    </>
  );
}
