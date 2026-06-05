export interface Currency {
  code: string;
  name: string;
}

export interface ExchangeRateResponse {
  base: string;
  date: string;
  rates: Record<string, number>;
}

export interface CurrenciesResponse {
  [code: string]: {
    name: string;
    symbol: string;
  };
}
