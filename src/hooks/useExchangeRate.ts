import { useState, useEffect } from 'react';
import {
  Currency,
  ExchangeRateResponse,
  CurrenciesResponse,
} from '@/types/currency';

interface UseExchangeRateResult {
  currencies: Currency[];
  rate: number | null;
  inverseRate: number | null;
  lastUpdated: string | null;
  loading: boolean;
  error: string | null;
}

export function useExchangeRate(
  from: string,
  to: string,
): UseExchangeRateResult {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [rate, setRate] = useState<number | null>(null);
  const [inverseRate, setInverseRate] = useState<number | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://api.vatcomply.com/currencies')
      .then((res) => res.json())
      .then((data: CurrenciesResponse) => {
        const list: Currency[] = Object.entries(data).map(([code, info]) => ({
          code,
          name: info.name,
        }));
        setCurrencies(list.sort((a, b) => a.name.localeCompare(b.name)));
      })
      .catch(() => setError('Failed to load currencies'));
  }, []);

  useEffect(() => {
    if (!from || !to) return;

    let cancelled = false;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setError(null);

    fetch(`https://api.vatcomply.com/rates?base=${from}`)
      .then((res) => res.json())
      .then((data: ExchangeRateResponse) => {
        if (cancelled) return;
        const exchangeRate = data.rates[to];
        setRate(exchangeRate ?? null);
        setInverseRate(exchangeRate ? 1 / exchangeRate : null);
        setLastUpdated(data.date);
      })
      .catch(() => {
        if (!cancelled) setError('Failed to fetch exchange rate');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [from, to]);

  return { currencies, rate, inverseRate, lastUpdated, loading, error };
}
