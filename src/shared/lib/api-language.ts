import type { NewsLanguage } from '@/shared/api/types';
import type { AppLocale } from '@/shared/lib/locale';

/** Язык контента для бэка (kk | ru) */
export function toNewsLanguage(locale: AppLocale): NewsLanguage {
  return locale === 'ru' ? 'ru' : 'kk';
}

/** Значение заголовка Accept-Language для публичных новостей */
export function toAcceptLanguage(locale: AppLocale): string {
  const lang = toNewsLanguage(locale);
  return `${lang},${lang === 'kk' ? 'ru' : 'kk'};q=0.8`;
}