import { useState, useEffect, useCallback } from "react";
import { useExchangeRate } from "@/hooks/useExchangeRate";
import ConversionHeader from "./ConversionHeader";
import ConversionHero from "./ConversionHero";
import ConversionForm from "./ConversionForm";
import ConversionResult from "./ConversionResult";
import { formatLastUpdated } from "@/utils/formatDate";
import { calculateConversion } from "@/utils/currencyUtils";
import "@/styles/CurrencyConverter.scss";

const defaultClassName = "currency-converter";
const DEFAULT_FROM = "USD";
const DEFAULT_TO = "EUR";
const DEBOUNCE_MS = 300;

const CurrencyConverter = () => {
  const [amount, setAmount] = useState<string>("1");
  const [from, setFrom] = useState(DEFAULT_FROM);
  const [to, setTo] = useState(DEFAULT_TO);
  const [debouncedAmount, setDebouncedAmount] = useState<string>("1");

  const { currencies, rate, inverseRate, lastUpdated, loading, error } = useExchangeRate(from, to);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedAmount(amount), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [amount]);

  const handleAmountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (inputValue === "" || parseFloat(inputValue) >= 0) setAmount(inputValue);
  }, []);

  const handleSwap = useCallback(() => {
    setFrom(to);
    setTo(from);
  }, [from, to]);

  const fromCurrency = currencies.find((currency) => currency.code === from);
  const toCurrency = currencies.find((currency) => currency.code === to);

  const numericAmount = parseFloat(debouncedAmount) || 0;
  const converted = calculateConversion(numericAmount, rate);

  const formattedLastUpdated = lastUpdated ? formatLastUpdated(lastUpdated) : null;

  return (
    <div className={defaultClassName}>
      <ConversionHeader defaultClassName={defaultClassName} />

      <ConversionHero
        defaultClassName={defaultClassName}
        amount={numericAmount}
        fromCode={from}
        toCode={to}
        fromName={fromCurrency?.name ?? from}
        toName={toCurrency?.name ?? to}
      />

      <div className={`${defaultClassName}__card`}>
        <ConversionForm
          defaultClassName={defaultClassName}
          amount={amount}
          from={from}
          to={to}
          currencies={currencies}
          onAmountChange={handleAmountChange}
          onFromChange={(e) => setFrom(e.target.value)}
          onToChange={(e) => setTo(e.target.value)}
          onSwap={handleSwap}
        />

        <ConversionResult
          defaultClassName={defaultClassName}
          amount={numericAmount}
          converted={converted}
          fromName={fromCurrency?.name ?? from}
          toName={toCurrency?.name ?? to}
          fromCode={from}
          toCode={to}
          inverseRate={inverseRate ?? 0}
          lastUpdated={formattedLastUpdated}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
};

export default CurrencyConverter;
