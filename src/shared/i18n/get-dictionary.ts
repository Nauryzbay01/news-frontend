import { kk } from '@/shared/i18n/locales/kk';
import { ru } from '@/shared/i18n/locales/ru';
import type { Dictionary } from '@/shared/i18n/types';
import type { AppLocale } from '@/shared/lib/locale';

const dictionaries: Record<AppLocale, Dictionary> = {
  kk,
  ru,
};

export function getDictionary(locale: AppLocale): Dictionary {
  return dictionaries[locale];
}