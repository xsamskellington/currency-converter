import type { Currency } from '@/types/currency';
import { filterCurrencies } from '@/utils/currencyUtils';
import SwapButton from './SwapButton';
import CurrencySelect from './CurrencySelect';

interface ConversionFormProps {
  defaultClassName: string;
  amount: string;
  from: string;
  to: string;
  currencies: Currency[];
  onAmountChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFromChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onToChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onSwap: () => void;
}

const ConversionForm = ({
  defaultClassName,
  amount,
  from,
  to,
  currencies,
  onAmountChange,
  onFromChange,
  onToChange,
  onSwap,
}: ConversionFormProps) => (
  <div className={`${defaultClassName}__inputs`}>
    <div className={`${defaultClassName}__field`}>
      <label className={`${defaultClassName}__label`}>Amount</label>
      <div className={`${defaultClassName}__amount-wrapper`}>
        <span className={`${defaultClassName}__currency-symbol`}>$</span>
        <input
          className={`${defaultClassName}__input`}
          type="number"
          min="0"
          value={amount}
          onChange={onAmountChange}
          aria-label="Amount"
        />
      </div>
    </div>

    <CurrencySelect
      defaultClassName={defaultClassName}
      label="From"
      value={from}
      currencies={filterCurrencies(currencies, to)}
      ariaLabel="From currency"
      onChange={onFromChange}
    />

    <SwapButton defaultClassName={defaultClassName} onClick={onSwap} />

    <CurrencySelect
      defaultClassName={defaultClassName}
      label="To"
      value={to}
      currencies={filterCurrencies(currencies, from)}
      ariaLabel="To currency"
      onChange={onToChange}
    />
  </div>
);

export default ConversionForm;
