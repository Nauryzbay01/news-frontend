import Link from 'next/link';

import { getDictionary } from '@/shared/i18n';
import type { AppLocale } from '@/shared/lib/locale';

type Props = {
  locale: AppLocale;
  basePath: string;
  page: number;
  totalPages: number;
};

function pageHref(basePath: string, page: number): string {
  if (page <= 1) return basePath;
  return `${basePath}?page=${page}`;
}

function buildPaginationItems(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const items: (number | 'ellipsis')[] = [1];
  if (current > 3) items.push('ellipsis');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let p = start; p <= end; p += 1) {
    items.push(p);
  }

  if (current < total - 2) items.push('ellipsis');
  items.push(total);
  return items;
}

export function SitePagination({ locale, basePath, page, totalPages }: Props) {
  if (totalPages <= 1) return null;

  const t = getDictionary(locale);
  const items = buildPaginationItems(page, totalPages);

  return (
    <nav className="site-pagination" aria-label={t.pagination.navAria}>
      {page > 1 ? (
        <Link href={pageHref(basePath, page - 1)} className="site-pagination__link">
          {t.pagination.prev}
        </Link>
      ) : (
        <span className="site-pagination__link site-pagination__link--disabled" aria-hidden="true">
          {t.pagination.prev}
        </span>
      )}

      <ol className="site-pagination__pages">
        {items.map((item, index) => (
          <li key={item === 'ellipsis' ? `gap-${index}` : item}>
            {item === 'ellipsis' ? (
              <span className="site-pagination__ellipsis" aria-hidden="true">
                …
              </span>
            ) : item === page ? (
              <span className="site-pagination__link site-pagination__link--active" aria-current="page">
                {item}
              </span>
            ) : (
              <Link href={pageHref(basePath, item)} className="site-pagination__link">
                {item}
              </Link>
            )}
          </li>
        ))}
      </ol>

      {page < totalPages ? (
        <Link href={pageHref(basePath, page + 1)} className="site-pagination__link">
          {t.pagination.next}
        </Link>
      ) : (
        <span className="site-pagination__link site-pagination__link--disabled" aria-hidden="true">
          {t.pagination.next}
        </span>
      )}
    </nav>
  );
}