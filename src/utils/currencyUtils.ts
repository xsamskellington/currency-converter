import { Currency } from "@/types/currency";

export const calculateConversion = (amount: number, rate: number | null): number =>
  rate !== null ? amount * rate : 0;

export const filterCurrencies = (currencies: Currency[], excludeCode: string): Currency[] =>
  currencies.filter((currency) => currency.code !== excludeCode);
