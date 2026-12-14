import Link from 'next/link';

import { getDictionary } from '@/shared/i18n';
import { defaultLocale } from '@/shared/lib/locale';
import { SiteChrome } from '@/widgets/site-chrome';

export default async function NotFound() {
  const locale = defaultLocale;
  const t = getDictionary(locale);

  return (
    <div lang={locale}>
      <SiteChrome locale={locale}>
        <div className="site-shell">
          <main className="page-stub site-main">
            <h1>404</h1>
            <p>{t.notFound.message}</p>
            <p>
              <Link href={`/${locale}`}>{t.notFound.homeLink}</Link>
            </p>
          </main>
        </div>
      </SiteChrome>
    </div>
  );
}