import Link from "next/link";

import type { NewsSummaryResponse } from "@/entities/news";

type Props = {
  items: NewsSummaryResponse[];
  locale: string;
  title?: string;
};

function TrendingLinks({
  items,
  locale,
  keyPrefix = "",
}: {
  items: NewsSummaryResponse[];
  locale: string;
  keyPrefix?: string;
}) {
  return (
    <>
      {items.map((item) => (
        <Link
          key={`${keyPrefix}${item.id}`}
          href={`/${locale}/news/${item.slug}`}
          className="trending-bar__item"
        >
          <span className="trending-bar__bullet" aria-hidden="true">
            •
          </span>
          {item.title}
        </Link>
      ))}
    </>
  );
}

export function TrendingBar({ items, locale, title = "TRENDING" }: Props) {
  if (items.length === 0) return null;

  return (
    <section className="trending-bar" aria-label={title}>
      <div className="trending-bar__shell">
        <span className="trending-bar__label">{title}</span>
        <div className="trending-bar__viewport">
          <div className="trending-bar__marquee">
            <div className="trending-bar__track">
              <TrendingLinks items={items} locale={locale} />
            </div>
            <div className="trending-bar__track" aria-hidden="true">
              <TrendingLinks items={items} locale={locale} keyPrefix="dup-" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}