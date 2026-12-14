import { getDictionary } from '@/shared/i18n';
import type { AppLocale } from '@/shared/lib/locale';

type Props = {
  locale: AppLocale;
  label?: string;
};

export function AdPlaceholder({ locale, label }: Props) {
  const t = getDictionary(locale);
  const ariaLabel = label ?? t.ad.label;

  return (
    <aside className="ad-placeholder wireframe-block" aria-label={ariaLabel}>
      {ariaLabel}
    </aside>
  );
}