import { env } from '@/shared/config/env';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export type ApiRequestOptions = Omit<RequestInit, 'body'> & {
  token?: string;
  body?: unknown;
  searchParams?: Record<string, string | number | undefined>;
};

function buildUrl(path: string, searchParams?: ApiRequestOptions['searchParams']): string {
  const url = new URL(path, env.apiUrl);
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { token, body, searchParams, headers: initHeaders, ...rest } = options;

  const headers = new Headers(initHeaders);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const { next: nextConfig, cache, ...fetchRest } = rest as RequestInit & {
    next?: { revalidate?: number };
  };

  const response = await fetch(buildUrl(path, searchParams), {
    ...fetchRest,
    cache,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...(cache === 'no-store' ? {} : { next: nextConfig ?? { revalidate: 60 } }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new ApiError(response.status, text || response.statusText);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}