import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getCategories, getCategoryName } from '@/entities/category';
import { fetchAllPublishedNews, filterNewsByCategory } from '@/entities/news';
import { getDictionary } from '@/shared/i18n';
import {
  CATEGORY_NEWS_PAGE_SIZE,
  paginateItems,
  parsePageParam,
} from '@/shared/lib/paginate';
import { isAppLocale, type AppLocale } from '@/shared/lib/locale';
import { NewsCardsGrid } from '@/widgets/news-cards-grid';
import { SitePagination } from '@/widgets/site-pagination';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ page?: string }>;
};

export default async function CategoryPage({ params, searchParams }: Props) {
  const { locale: localeParam, id } = await params;
  const { page: pageQuery } = await searchParams;
  if (!isAppLocale(localeParam)) notFound();
  const locale = localeParam as AppLocale;

  const t = getDictionary(locale);
  const [categories, allNews] = await Promise.all([
    getCategories(),
    fetchAllPublishedNews(locale),
  ]);

  const category = categories.find((c) => c.id === id);
  if (!category) notFound();

  const inCategory = filterNewsByCategory(allNews, id);
  const requestedPage = parsePageParam(pageQuery);
  const { items, page, totalPages } = paginateItems(
    inCategory,
    requestedPage,
    CATEGORY_NEWS_PAGE_SIZE,
  );

  const basePath = `/${locale}/category/${id}`;

  return (
    <div className="site-shell">
      <main className="page-stub site-main category-page">
        <p>
          <Link href={`/${locale}`}>{t.common.back}</Link>
        </p>
        <header className="block-head category-page__head">
          <h1 className="block-head__title">{getCategoryName(category, locale)}</h1>
        </header>

        {inCategory.length === 0 ? (
          <p className="news-meta">{t.category.empty}</p>
        ) : (
          <>
            <NewsCardsGrid locale={locale} items={items} />
            <SitePagination
              locale={locale}
              basePath={basePath}
              page={page}
              totalPages={totalPages}
            />
          </>
        )}
      </main>
    </div>
  );
}