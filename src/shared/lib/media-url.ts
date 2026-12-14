import { env } from '@/shared/config/env';

/** Абсолютный URL обложки (/api/files/... с бэка или внешняя ссылка) */
export function resolveMediaUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/')) return `${env.apiUrl}${url}`;
  return url;
}