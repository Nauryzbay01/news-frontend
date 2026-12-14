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

type Props = {
  locale: AppLocale;
  title: string;
  moreHref: string;
  moreLabel: string;
  main: NewsSummaryResponse | undefined;
  aside: NewsSummaryResponse[];
  subgrid: NewsSummaryResponse[];
  categoriesById: Map<string, CategoryResponse>;
};

function categoryLabel(
  item: NewsSummaryResponse,
  categoriesById: Map<string, CategoryResponse>,
  locale: AppLocale,
): string | undefined {
  const id = item.categories[0];
  if (!id) return undefined;
  const category = categoriesById.get(id);
  return category ? getCategoryName(category, locale) : undefined;
}

export function RecentNewsBlock({
  locale,
  title,
  moreHref,
  moreLabel,
  main,
  aside,
  subgrid,
  categoriesById,
}: Props) {
  return (
    <section className="recent-news" aria-labelledby="recent-news-title">
      <div className="block-head">
        <h2 id="recent-news-title" className="block-head__title">
          {title}
        </h2>
        <Link href={moreHref} className="block-head__more">
          {moreLabel}
        </Link>
      </div>

      <div className="recent-news__layout">
        <div className="recent-news__primary">
          {main ? (
            <Link
              href={`/${locale}/news/${main.slug}`}
              className="recent-news__main"
            >
              <div
                className="recent-news__main-image"
                style={{
                  backgroundImage: `url(${resolveMediaUrl(main.coverImageUrl)})`,
                }}
                role="presentation"
              />
              <div className="recent-news__main-body">
                {(() => {
                  const tag = categoryLabel(main, categoriesById, locale);
                  return tag ? <span className="news-tag">{tag}</span> : null;
                })()}
                <h3 className="recent-news__main-title">{main.title}</h3>
                <time className="news-meta">
                  {formatRelativePublished(main.publishedAt)}
                </time>
              </div>
            </Link>
          ) : (
            <div className="recent-news__main wireframe-block">
              Негізгі жаңалық / Главная новость
            </div>
          )}

          {subgrid.length > 0 ? (
            <div className="recent-news__subgrid">
              {subgrid.map((item) => (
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
                  {categoryLabel(item, categoriesById, locale) ? (
                    <span className="news-tag">
                      {categoryLabel(item, categoriesById, locale)}
                    </span>
                  ) : null}
                  <h4 className="news-card-compact__title">{item.title}</h4>
                  <time className="news-meta">
                    {formatNewsDate(item.publishedAt, locale)}
                  </time>
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <aside className="recent-news__aside">
          <ul className="recent-news__aside-list">
            {aside.length > 0
              ? aside.map((item) => (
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
                          {formatRelativePublished(item.publishedAt)}
                        </time>
                        {categoryLabel(item, categoriesById, locale) ? (
                          <span className="news-tag news-tag--inline">
                            {categoryLabel(item, categoriesById, locale)}
                          </span>
                        ) : null}
                      </div>
                    </Link>
                  </li>
                ))
              : [1, 2, 3, 4, 5].map((n) => (
                  <li key={n}>
                    <div className="news-row-card wireframe-block">
                      Карточка {n}
                    </div>
                  </li>
                ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
