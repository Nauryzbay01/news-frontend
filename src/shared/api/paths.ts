/** Пути REST API (без базового URL) */

export const apiPaths = {
  auth: {
    login: '/api/auth/login',
  },
  categories: {
    list: '/api/categories',
    byId: (id: string) => `/api/categories/${id}`,
  },
  news: {
    list: '/api/news',
    published: '/api/news/published',
    bySlug: (slug: string) => `/api/news/slug/${encodeURIComponent(slug)}`,
    byUuid: (id: string) => `/api/news/uuid/${id}`,
    byId: (id: string) => `/api/news/${id}`,
    publish: (id: string) => `/api/news/${id}/publish`,
    unpublish: (id: string) => `/api/news/${id}/unpublish`,
  },
  files: {
    upload: '/api/files',
    byName: (name: string) => `/api/files/${encodeURIComponent(name)}`,
  },
} as const;