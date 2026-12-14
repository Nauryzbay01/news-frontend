export const CATEGORY_NEWS_PAGE_SIZE = 16;

export type PaginatedSlice<T> = {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
};

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number,
): PaginatedSlice<T> {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    totalPages,
    totalItems,
  };
}

export function parsePageParam(value: string | undefined): number {
  const n = Number.parseInt(value ?? '1', 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}