import { redirect } from 'next/navigation';

import { defaultLocale } from '@/shared/lib/locale';

export default function RootPage() {
  redirect(`/${defaultLocale}`);
}