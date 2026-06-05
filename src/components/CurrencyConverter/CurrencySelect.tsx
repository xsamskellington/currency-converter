import { Currency } from "@/types/currency";

interface CurrencySelectProps {
  defaultClassName: string;
  label: string;
  value: string;
  currencies: Currency[];
  ariaLabel: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const CurrencySelect = ({ defaultClassName, label, value, currencies, ariaLabel, onChange }: CurrencySelectProps) => (
  <div className={`${defaultClassName}__field`}>
    <label className={`${defaultClassName}__label`}>{label}</label>
    <div className={`${defaultClassName}__select-wrapper`}>
      <select
        className={`${defaultClassName}__select`}
        value={value}
        onChange={onChange}
        aria-label={ariaLabel}
      >
        {currencies.map((currency) => (
          <option key={currency.code} value={currency.code}>
            {currency.name}
          </option>
        ))}
      </select>
    </div>
  </div>
);

export default CurrencySelect;
