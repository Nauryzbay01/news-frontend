import { notFound } from 'next/navigation';

import { isAppLocale, locales, type AppLocale } from '@/shared/lib/locale';
import { SiteChrome } from '@/widgets/site-chrome';

export const dynamic = 'force-dynamic';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: localeParam } = await params;

  if (!isAppLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as AppLocale;

  return (
    <div lang={locale}>
      <SiteChrome locale={locale}>{children}</SiteChrome>
    </div>
  );
}