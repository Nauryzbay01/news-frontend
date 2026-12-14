function trimSlash(url: string): string {
  return url.replace(/\/$/, '');
}

/** SSR: можно задать API_URL (docker), в браузере — NEXT_PUBLIC_API_URL */
const apiUrl = trimSlash(
  process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8080',
);

export const env = {
  apiUrl,
  siteName: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Aina News',
} as const;