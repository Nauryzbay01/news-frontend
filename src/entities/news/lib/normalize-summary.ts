import type { NewsSummaryResponse } from '@/entities/news/model/types';

/** Ответ бэка: categories как Set → JSON-массив UUID */
export function normalizeNewsSummary(raw: NewsSummaryResponse): NewsSummaryResponse {
  const categories = Array.isArray(raw.categories) ? raw.categories : [];

  return {
    ...raw,
    categories,
  };
}

export function normalizeNewsSummaries(items: NewsSummaryResponse[]): NewsSummaryResponse[] {
  return items.map(normalizeNewsSummary);
}