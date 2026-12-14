import Link from 'next/link';

import type { NewsSummaryResponse } from '@/entities/news';
import { formatNewsDate } from '@/shared/lib/format-date';
import type { AppLocale } from '@/shared/lib/locale';
import { resolveMediaUrl } from '@/shared/lib/media-url';

type Props = {
  locale: AppLocale;
  items: NewsSummaryResponse[];
};

export function NewsCardsGrid({ locale, items }: Props) {
  return (
    <div className="category-section__cards-row category-page__grid">
      {items.map((item) => (
        <Link
          key={item.id}
          href={`/${locale}/news/${item.slug}`}
          className="news-card-compact"
        >
          <div
            className="news-card-compact__image"
            style={{ backgroundImage: `url(${resolveMediaUrl(item.coverImageUrl)})` }}
            role="presentation"
          />
          <h3 className="news-card-compact__title">{item.title}</h3>
          <time className="news-meta">{formatNewsDate(item.publishedAt, locale)}</time>
        </Link>
      ))}
    </div>
  );
}