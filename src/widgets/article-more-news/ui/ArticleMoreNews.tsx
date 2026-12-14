import Link from "next/link";

import type { CategoryResponse } from "@/entities/category";
import { getCategoryName } from "@/entities/category";
import type { NewsSummaryResponse } from "@/entities/news";
import { formatNewsDate } from "@/shared/lib/format-date";
import type { AppLocale } from "@/shared/lib/locale";
import { resolveMediaUrl } from "@/shared/lib/media-url";

type Props = {
  locale: AppLocale;
  title: string;
  moreHref: string;
  moreLabel: string;
  items: NewsSummaryResponse[];
  categoriesById: Map<string, CategoryResponse>;
};

export function ArticleMoreNews({
  locale,
  title,
  moreHref,
  moreLabel,
  items,
  categoriesById,
}: Props) {
  if (items.length === 0) return null;

  return (
    <section
      className="category-section article-page-more"
      aria-labelledby="article-more-news-title"
    >
      <div className="block-head">
        <h2 id="article-more-news-title" className="block-head__title">
          {title}
        </h2>
        <Link href={moreHref} className="block-head__more">
          {moreLabel}
        </Link>
      </div>
      <div className="category-section__cards-row">
        {items.map((item) => {
          const categoryId = item.categories[0];
          const category = categoryId
            ? categoriesById.get(categoryId)
            : undefined;

          return (
            <Link
              key={item.id}
              href={`/${locale}/news/${item.slug}`}
              className="news-card-compact"
            >
              <div
                className="news-card-compact__image"
                style={{
                  backgroundImage: `url(${resolveMediaUrl(item.coverImageUrl)})`,
                }}
                role="presentation"
              />
              {category ? (
                <span className="news-tag news-tag--inline">
                  {getCategoryName(category, locale)}
                </span>
              ) : null}
              <h3 className="news-card-compact__title">{item.title}</h3>
              <time className="news-meta">
                {formatNewsDate(item.publishedAt, locale)}
              </time>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
