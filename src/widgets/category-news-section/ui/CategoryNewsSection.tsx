import Link from "next/link";

import type { CategoryResponse } from "@/entities/category";
import { getCategoryName } from "@/entities/category";
import type { NewsSummaryResponse } from "@/entities/news";
import {
  formatNewsDate,
  formatRelativePublished,
} from "@/shared/lib/format-date";
import { resolveMediaUrl } from "@/shared/lib/media-url";
import type { AppLocale } from "@/shared/lib/locale";

type Variant = "featured-list" | "cards-row";

type Props = {
  category: CategoryResponse;
  items: NewsSummaryResponse[];
  locale: AppLocale;
  allLabel: string;
  variant?: Variant;
};

export function CategoryNewsSection({
  category,
  items,
  locale,
  allLabel,
  variant = "featured-list",
}: Props) {
  const title = getCategoryName(category, locale);
  const categoryHref = `/${locale}/category/${category.id}`;

  if (variant === "cards-row") {
    const row = items.slice(0, 4);

    return (
      <section className="category-section">
        <div className="block-head">
          <h2 className="block-head__title">{title}</h2>
          <Link href={categoryHref} className="block-head__more">
            {allLabel}
          </Link>
        </div>
        <div className="category-section__cards-row">
          {row.length > 0
            ? row.map((item) => (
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
                  <h3 className="news-card-compact__title">{item.title}</h3>

                  <time className="news-meta">
                    {formatNewsDate(item.publishedAt, locale)}
                  </time>
                </Link>
              ))
            : [1, 2, 3, 4].map((n) => (
                <div key={n} className="news-card-compact wireframe-block">
                  {title} {n}
                </div>
              ))}
        </div>
      </section>
    );
  }

  const [featured, ...rest] = items;

  return (
    <section className="category-section">
      <div className="block-head">
        <h2 className="block-head__title">{title}</h2>
        <Link href={categoryHref} className="block-head__more">
          {allLabel}
        </Link>
      </div>
      <div className="category-section__split">
        {featured ? (
          <Link
            href={`/${locale}/news/${featured.slug}`}
            className="category-section__featured"
          >
            <div
              className="category-section__featured-image"
              style={{
                backgroundImage: `url(${resolveMediaUrl(featured.coverImageUrl)})`,
              }}
              role="presentation"
            />
            <h3>{featured.title}</h3>
            <time className="news-meta">
              {formatRelativePublished(featured.publishedAt)}
            </time>
          </Link>
        ) : (
          <div className="category-section__featured wireframe-block">
            {title}
          </div>
        )}
        <ul className="category-section__list">
          {rest.length > 0
            ? rest.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/${locale}/news/${item.slug}`}
                    className="news-row-card"
                  >
                    <div
                      className="news-row-card__thumb"
                      style={{
                        backgroundImage: `url(${resolveMediaUrl(item.coverImageUrl)})`,
                      }}
                      role="presentation"
                    />
                    <div className="news-row-card__body">
                      <h4 className="news-row-card__title">{item.title}</h4>
                      <time className="news-meta">
                        {formatNewsDate(item.publishedAt, locale)}
                      </time>
                    </div>
                  </Link>
                </li>
              ))
            : null}
        </ul>
      </div>
    </section>
  );
}
