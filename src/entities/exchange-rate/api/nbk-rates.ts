import { FX_CODES, type ExchangeRate, type FxCode } from '@/entities/exchange-rate/model/types';

const NBK_RATES_URL = 'https://nationalbank.kz/rss/rates_all.xml';

function parseItem(xml: string, code: FxCode): ExchangeRate | null {
  const block = new RegExp(
    `<item>\\s*<title>${code}</title>[\\s\\S]*?<description>([\\d.]+)</description>\\s*<quant>(\\d+)</quant>`,
    'i',
  ).exec(xml);

  if (!block) return null;

  const description = Number.parseFloat(block[1]);
  const quant = Number.parseInt(block[2], 10) || 1;
  if (Number.isNaN(description)) return null;

  return {
    code,
    valueKzt: description / quant,
  };
}

export async function fetchNbrkExchangeRates(): Promise<ExchangeRate[]> {
  const response = await fetch(NBK_RATES_URL, {
    next: { revalidate: 3600 },
    headers: { Accept: 'application/xml, text/xml, */*' },
  });

  if (!response.ok) {
    throw new Error(`NBK rates: HTTP ${response.status}`);
  }

  const xml = await response.text();
  const rates: ExchangeRate[] = [];

  for (const code of FX_CODES) {
    const item = parseItem(xml, code);
    if (item) rates.push(item);
  }

  return rates;
}