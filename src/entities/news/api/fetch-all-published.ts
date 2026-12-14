import type { NewsSummaryResponse } from '@/entities/news/model/types';
import { toAcceptLanguage } from '@/shared/lib/api-language';
import type { AppLocale } from '@/shared/lib/locale';

import { getPublishedNews } from './news-api';

const BATCH_SIZE = 100;
const MAX_PAGES = 50;

/** Все опубликованные новости локали (для фильтрации по категории на клиенте) */
export async function fetchAllPublishedNews(locale: AppLocale): Promise<NewsSummaryResponse[]> {
  const acceptLanguage = toAcceptLanguage(locale);
  const all: NewsSummaryResponse[] = [];

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const batch = await getPublishedNews({ page, size: BATCH_SIZE, acceptLanguage });
    all.push(...batch);
    if (batch.length < BATCH_SIZE) break;
  }

  return all;
}