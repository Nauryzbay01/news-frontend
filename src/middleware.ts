import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { defaultLocale } from '@/shared/lib/locale';

/** Старые ссылки /en → локаль по умолчанию */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en/, `/${defaultLocale}`);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/en', '/en/:path*'],
};