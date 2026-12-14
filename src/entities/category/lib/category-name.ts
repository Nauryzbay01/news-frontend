import type { CategoryResponse } from '@/entities/category/model/types';
import type { AppLocale } from '@/shared/lib/locale';

export function getCategoryName(category: CategoryResponse, locale: AppLocale): string {
  return locale === 'kk' ? category.nameKk : category.nameRu;
}

export function sortCategories(categories: CategoryResponse[]): CategoryResponse[] {
  return [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
}