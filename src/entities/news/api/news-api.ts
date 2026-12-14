import { normalizeNewsSummaries } from '@/entities/news/lib/normalize-summary';
import {
  apiPaths,
  apiRequest,
  type NewsCreateRequest,
  type NewsResponse,
  type NewsSummaryResponse,
  type NewsUpdateRequest,
  type PageParams,
} from '@/shared/api';

const siteCache = { cache: 'no-store' as const };

export type PublishedNewsParams = PageParams & {
  acceptLanguage: string;
};

function withAcceptLanguage(acceptLanguage: string): HeadersInit {
  return { 'Accept-Language': acceptLanguage };
}

export async function getPublishedNews(params: PublishedNewsParams): Promise<NewsSummaryResponse[]> {
  const { acceptLanguage, page, size } = params;
  const items = await apiRequest<NewsSummaryResponse[]>(apiPaths.news.published, {
    searchParams: { page: page ?? 0, size: size ?? 100 },
    headers: withAcceptLanguage(acceptLanguage),
    ...siteCache,
  });
  return normalizeNewsSummaries(items);
}

export function getPublishedNewsBySlug(slug: string, acceptLanguage: string): Promise<NewsResponse> {
  return apiRequest<NewsResponse>(apiPaths.news.bySlug(slug), {
    headers: withAcceptLanguage(acceptLanguage),
    ...siteCache,
  });
}

export function getNewsList(params: PageParams, token: string): Promise<NewsSummaryResponse[]> {
  return apiRequest<NewsSummaryResponse[]>(apiPaths.news.list, {
    searchParams: { page: params.page ?? 0, size: params.size ?? 20 },
    token,
    cache: 'no-store',
  });
}

export function getNewsByUuid(id: string, token: string): Promise<NewsResponse> {
  return apiRequest<NewsResponse>(apiPaths.news.byUuid(id), { token, cache: 'no-store' });
}

export function createNews(body: NewsCreateRequest, token: string): Promise<NewsResponse> {
  return apiRequest<NewsResponse>(apiPaths.news.list, {
    method: 'POST',
    body,
    token,
  });
}

export function updateNews(id: string, body: NewsUpdateRequest, token: string): Promise<NewsResponse> {
  return apiRequest<NewsResponse>(apiPaths.news.byId(id), {
    method: 'PUT',
    body,
    token,
  });
}

export function deleteNews(id: string, token: string): Promise<void> {
  return apiRequest<void>(apiPaths.news.byId(id), {
    method: 'DELETE',
    token,
  });
}

export function publishNews(id: string, token: string): Promise<NewsResponse> {
  return apiRequest<NewsResponse>(apiPaths.news.publish(id), {
    method: 'POST',
    token,
  });
}

export function unpublishNews(id: string, token: string): Promise<NewsResponse> {
  return apiRequest<NewsResponse>(apiPaths.news.unpublish(id), {
    method: 'POST',
    token,
  });
}