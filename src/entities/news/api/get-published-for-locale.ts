import type { NewsSummaryResponse } from '@/entities/news/model/types';
import type { NewsLanguage } from '@/shared/api/types';
import { toAcceptLanguage, toNewsLanguage } from '@/shared/lib/api-language';
import type { AppLocale } from '@/shared/lib/locale';

import { getPublishedNews, type PublishedNewsParams } from './news-api';

export type PublishedForLocaleResult = {
  items: NewsSummaryResponse[];
  requestedLanguage: NewsLanguage;
  alternateLocaleWithNews: AppLocale | null;
};

const alternateLocale = (locale: AppLocale): AppLocale => (locale === 'kk' ? 'ru' : 'kk');

export async function getPublishedNewsForLocale(
  locale: AppLocale,
  pagination: Omit<PublishedNewsParams, 'acceptLanguage'> = {},
): Promise<PublishedForLocaleResult> {
  const requestedLanguage = toNewsLanguage(locale);
  const items = await getPublishedNews({
    ...pagination,
    acceptLanguage: toAcceptLanguage(locale),
  });

  if (items.length > 0) {
    return { items, requestedLanguage, alternateLocaleWithNews: null };
  }

  const alt = alternateLocale(locale);
  const probe = await getPublishedNews({
    page: 0,
    size: 1,
    acceptLanguage: toAcceptLanguage(alt),
  });

  return {
    items,
    requestedLanguage,
    alternateLocaleWithNews: probe.length > 0 ? alt : null,
  };
}