import Link from "next/link";

import type { CategoryResponse } from "@/entities/category";
import { getCategoryName } from "@/entities/category";
import type { NewsSummaryResponse } from "@/entities/news";
import { formatRelativePublished } from "@/shared/lib/format-date";
import type { AppLocale } from "@/shared/lib/locale";

type Props = {
  title: string;
  items: NewsSummaryResponse[];
  categoriesById: Map<string, CategoryResponse>;
  locale: AppLocale;
  moreHref: string;
  moreLabel: string;
};

export function LatestNewsList({
  title,
  items,
  categoriesById,
  locale,
  moreHref,
  moreLabel,
}: Props) {
  return (
    <section className="latest-news">
      <h2 className="section-title">{title}</h2>
      <ol className="latest-news__list">
        {items.length === 0 ? (
          <li className="wireframe-block">Список последних новостей</li>
        ) : (
          items.map((item, index) => {
            const categoryId = item.categories[0];
            const category = categoryId
              ? categoriesById.get(categoryId)
              : undefined;

            return (
              <li key={item.id} className="latest-news__item">
                <span className="latest-news__index">{index + 1}.</span>
                <Link
                  href={`/${locale}/news/${item.slug}`}
                  className="latest-news__link"
                >
                  {item.title}
                </Link>
                <time className="latest-news__time">
                  {formatRelativePublished(item.publishedAt)}
                </time>
                {category ? (
                  <span className="latest-news__category">
                    {getCategoryName(category, locale)}
                  </span>
                ) : null}
              </li>
            );
          })
        )}
      </ol>
      <Link href={moreHref} className="section-more-link">
        {moreLabel}
      </Link>
    </section>
  );
}
