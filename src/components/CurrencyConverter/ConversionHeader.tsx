interface ConversionHeaderProps {
  defaultClassName: string;
}

const ConversionHeader = ({ defaultClassName }: ConversionHeaderProps) => (
  <header className={`${defaultClassName}__header`}>
    <span className={`${defaultClassName}__brand`}>Currency Converter</span>
  </header>
);

export default ConversionHeader;
