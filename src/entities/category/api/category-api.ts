import { apiPaths, apiRequest, type CategoryCreateRequest, type CategoryResponse, type CategoryUpdateRequest } from '@/shared/api';

export function getCategories(): Promise<CategoryResponse[]> {
  return apiRequest<CategoryResponse[]>(apiPaths.categories.list, { cache: 'no-store' });
}

export function getCategoryById(id: string, token: string): Promise<CategoryResponse> {
  return apiRequest<CategoryResponse>(apiPaths.categories.byId(id), { token });
}

export function createCategory(body: CategoryCreateRequest, token: string): Promise<CategoryResponse> {
  return apiRequest<CategoryResponse>(apiPaths.categories.list, {
    method: 'POST',
    body,
    token,
  });
}

export function updateCategory(id: string, body: CategoryUpdateRequest, token: string): Promise<CategoryResponse> {
  return apiRequest<CategoryResponse>(apiPaths.categories.byId(id), {
    method: 'PUT',
    body,
    token,
  });
}

export function deleteCategory(id: string, token: string): Promise<void> {
  return apiRequest<void>(apiPaths.categories.byId(id), {
    method: 'DELETE',
    token,
  });
}