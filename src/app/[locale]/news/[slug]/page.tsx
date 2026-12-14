import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getCategories,
  getCategoryName,
  sortCategories,
} from "@/entities/category";
import {
  getPublishedNewsBySlug,
  getPublishedNewsForLocale,
  TipTapArticleBody,
} from "@/entities/news";
import { ApiError } from "@/shared/api";
import { getDictionary } from "@/shared/i18n";
import { toAcceptLanguage } from "@/shared/lib/api-language";
import { formatNewsDate } from "@/shared/lib/format-date";
import { isAppLocale, type AppLocale } from "@/shared/lib/locale";
import { resolveMediaUrl } from "@/shared/lib/media-url";
import { ArticleMoreNews } from "@/widgets/article-more-news";

export const dynamic = "force-dynamic";

const MORE_NEWS_COUNT = 4;

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

function pickMoreNews(
  items: Awaited<ReturnType<typeof getPublishedNewsForLocale>>["items"],
  currentSlug: string,
  primaryCategoryId: string | undefined,
): typeof items {
  const rest = items.filter((item) => item.slug !== currentSlug);
  if (!primaryCategoryId) return rest.slice(0, MORE_NEWS_COUNT);

  const sameCategory = rest.filter(
    (item) => item.categories[0] === primaryCategoryId,
  );
  const other = rest.filter((item) => item.categories[0] !== primaryCategoryId);
  return [...sameCategory, ...other].slice(0, MORE_NEWS_COUNT);
}

export default async function NewsArticlePage({ params }: Props) {
  const { locale: localeParam, slug } = await params;
  if (!isAppLocale(localeParam)) notFound();
  const locale = localeParam as AppLocale;
  const t = getDictionary(locale);

  try {
    const [article, categoriesRaw, published] = await Promise.all([
      getPublishedNewsBySlug(slug, toAcceptLanguage(locale)),
      getCategories(),
      getPublishedNewsForLocale(locale, { size: 100 }),
    ]);

    const categoriesById = new Map(
      sortCategories(categoriesRaw).map((c) => [c.id, c]),
    );
    const categoryIds = Array.isArray(article.categories)
      ? article.categories
      : [];
    const category = categoryIds[0]
      ? categoriesById.get(categoryIds[0])
      : undefined;
    const moreNews = pickMoreNews(published.items, slug, categoryIds[0]);

    return (
      <div className="site-shell">
        <main className="site-main">
          <article className="article-page">
            <p className="article-page__back">
              <Link href={`/${locale}`}>{t.common.back}</Link>
            </p>
            {category ? (
              <span className="news-tag">
                {getCategoryName(category, locale)}
              </span>
            ) : null}
            <h1 className="article-page__title">{article.title}</h1>
            <p className="news-meta article-page__meta">
              {formatNewsDate(article.publishedAt, locale)}
              {article.authorName ? ` · ${article.authorName}` : ""}
            </p>
            <div
              className="article-page__cover"
              style={{
                backgroundImage: `url(${resolveMediaUrl(article.coverImageUrl)})`,
              }}
              role="img"
              aria-label={article.title}
            />
            {article.metaDescription ? (
              <p className="article-page__lead">{article.metaDescription}</p>
            ) : null}
            <TipTapArticleBody content={article.content} />
          </article>
          <ArticleMoreNews
            locale={locale}
            title={t.article.moreNews}
            moreHref={`/${locale}/latest`}
            moreLabel={t.common.all}
            items={moreNews}
            categoriesById={categoriesById}
          />
        </main>
      </div>
    );
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
}
