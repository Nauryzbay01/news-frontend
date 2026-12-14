export const FX_CODES = ['USD', 'EUR', 'RUB', 'CNY'] as const;

export type FxCode = (typeof FX_CODES)[number];

export type ExchangeRate = {
  code: FxCode;
  /** Значение в тенге за 1 единицу валюты */
  valueKzt: number;
};