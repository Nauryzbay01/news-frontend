import { getExchangeRates } from "@/entities/exchange-rate";
import type { AppLocale } from "@/shared/lib/locale";

type Props = {
  locale: AppLocale;
};

function formatRateValue(value: number, locale: AppLocale): string {
  return value.toLocaleString(locale === "kk" ? "kk-KZ" : "ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Верхняя полоса: дата и курсы НБ РК */
export async function TopInfoBar({ locale }: Props) {
  const rates = await getExchangeRates();
  const date = new Intl.DateTimeFormat(locale === "kk" ? "kk-KZ" : "ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="site-shell">
      <div className="top-info-bar">
        <span className="top-info-bar__date">{date}</span>
        <div className="top-info-bar__rates">
          {rates.length > 0 ? (
            rates.map((rate, index) => (
              <span key={rate.code} className="top-info-bar__rate">
                {index > 0 ? (
                  <span className="top-info-bar__sep" aria-hidden="true">
                    ·
                  </span>
                ) : null}
                <strong>{rate.code}</strong>
                {formatRateValue(rate.valueKzt, locale)}
              </span>
            ))
          ) : (
            <span className="top-info-bar__rates-fallback">
              USD · EUR · RUB · CNY
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
