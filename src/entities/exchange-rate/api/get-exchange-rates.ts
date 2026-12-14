import type { ExchangeRate } from '@/entities/exchange-rate/model/types';

import { fetchNbrkExchangeRates } from './nbk-rates';

export async function getExchangeRates(): Promise<ExchangeRate[]> {
  try {
    return await fetchNbrkExchangeRates();
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[news-frontend] NBK exchange rates failed:', error);
    }
    return [];
  }
}