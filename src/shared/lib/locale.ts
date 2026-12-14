export const locales = ["kk", "ru"] as const;

export type AppLocale = (typeof locales)[number];

export const defaultLocale: AppLocale = "kk";

export function isAppLocale(value: string): value is AppLocale {
  return (locales as readonly string[]).includes(value);
}

export const localeLabels: Record<AppLocale, string> = {
  kk: "Қаз",
  ru: "Рус",
};
