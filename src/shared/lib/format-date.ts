import type { AppLocale } from "./locale";

const relativeFormatter = new Intl.RelativeTimeFormat("ru", {
  numeric: "auto",
});

export function formatNewsDate(iso: string, locale: AppLocale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const tag = locale === "kk" ? "kk-KZ" : "ru-RU";
  return new Intl.DateTimeFormat(tag, {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/** Упрощённый relative time для ленты (как «9 сағ бұрын» — позже локализуем) */
export function formatRelativePublished(iso: string): string {
  const date = new Date(iso);
  const diffMs = date.getTime() - Date.now();
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));

  if (Math.abs(diffHours) < 24) {
    return relativeFormatter.format(diffHours, "hour");
  }

  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return relativeFormatter.format(diffDays, "day");
}
