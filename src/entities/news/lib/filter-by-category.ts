import type { NewsSummaryResponse } from '@/entities/news/model/types';

import { normalizeNewsSummaries } from './normalize-summary';

export function filterNewsByCategory(
  items: NewsSummaryResponse[],
  categoryId: string,
  limit?: number,
): NewsSummaryResponse[] {
  const normalized = normalizeNewsSummaries(items);
  const filtered = normalized.filter((item) => item.categories.includes(categoryId));
  return limit !== undefined ? filtered.slice(0, limit) : filtered;
}