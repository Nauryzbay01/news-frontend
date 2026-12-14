import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getCategories, getCategoryName, sortCategories } from '@/entities/category';
import { getPublishedNewsForLocale } from '@/entities/news';
import { getDictionary } from '@/shared/i18n';
import { formatNewsDate } from '@/shared/lib/format-date';
import { isAppLocale, type AppLocale } from '@/shared/lib/locale';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function LatestNewsPage({ params }: Props) {
  const { locale: localeParam } = await params;
  if (!isAppLocale(localeParam)) notFound();
  const locale = localeParam as AppLocale;
  const t = getDictionary(locale);

  const [published, categoriesRaw] = await Promise.all([
    getPublishedNewsForLocale(locale, { size: 100 }),
    getCategories(),
  ]);
  const news = published.items;
  const categoriesById = new Map(sortCategories(categoriesRaw).map((c) => [c.id, c]));

  return (
    <div className="site-shell">
    <main className="page-stub site-main">
      <p>
        <Link href={`/${locale}`}>{t.common.back}</Link>
      </p>
      <h1>{t.latest.title}</h1>
      {news.length === 0 ? (
        <p className="news-meta">
          {t.latest.empty}
          {published.alternateLocaleWithNews ? (
            <>
              {' '}
              <Link href={`/${published.alternateLocaleWithNews}/latest`}>
                /{published.alternateLocaleWithNews}
              </Link>
            </>
          ) : null}
        </p>
      ) : (
        <ul className="latest-page-list">
          {news.map((item) => {
            const cat = item.categories[0] ? categoriesById.get(item.categories[0]) : undefined;
            return (
              <li key={item.id}>
                <Link href={`/${locale}/news/${item.slug}`}>{item.title}</Link>
                <span className="news-meta">
                  {formatNewsDate(item.publishedAt, locale)}
                  {cat ? ` · ${getCategoryName(cat, locale)}` : ''}
                  {item.authorName ? ` · ${item.authorName}` : ''}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </main>
    </div>
  );
}