import { notFound } from 'next/navigation';

import { HomePage } from '@/views/home';
import { isAppLocale } from '@/shared/lib/locale';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function LocaleHomePage({ params }: Props) {
  const { locale } = await params;
  if (!isAppLocale(locale)) notFound();

  return <HomePage locale={locale} />;
}