/** DTO из OpenAPI news-service (aina-backend) */

export type UUID = string;

export type NewsStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type NewsLanguage = 'kk' | 'ru';

export type TipTapContent = Record<string, unknown> | unknown[];

export interface CategoryResponse {
  id: UUID;
  nameKk: string;
  nameRu: string;
  sortOrder: number;
  isImportant: boolean;
}

export interface CategoryCreateRequest {
  nameKk: string;
  nameRu: string;
  sortOrder: number;
  isImportant: boolean;
}

export type CategoryUpdateRequest = CategoryCreateRequest;

export interface NewsSummaryResponse {
  id: UUID;
  slug: string;
  title: string;
  coverImageUrl: string;
  authorName: string;
  status: NewsStatus;
  publishedAt: string;
  createdAt: string;
  language?: NewsLanguage;
  categories: UUID[];
}

export interface NewsResponse {
  id: UUID;
  slug: string;
  title: string;
  coverImageUrl: string;
  content: TipTapContent;
  authorName: string;
  status: NewsStatus;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  categories: UUID[];
  language?: NewsLanguage;
  metaDescription?: string;
}

export interface NewsCreateRequest {
  slug: string;
  title: string;
  metaDescription?: string;
  coverImageUrl: string;
  content: TipTapContent;
  categoryIds: UUID[];
  language: NewsLanguage;
}

export interface NewsUpdateRequest {
  slug: string;
  title: string;
  metaDescription?: string;
  coverImageUrl: string;
  content: TipTapContent;
  categoryIds: UUID[];
}

export interface FileUploadResponse {
  name: string;
  url: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
}

export interface PageParams {
  page?: number;
  size?: number;
}