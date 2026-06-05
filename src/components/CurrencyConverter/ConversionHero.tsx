interface ConversionHeroProps {
  defaultClassName: string;
  amount: number;
  fromCode: string;
  toCode: string;
  fromName: string;
  toName: string;
}

const ConversionHero = ({ defaultClassName, amount, fromCode, toCode, fromName, toName }: ConversionHeroProps) => (
  <div className={`${defaultClassName}__hero`}>
    <h1 className={`${defaultClassName}__title`}>
      {amount} {fromCode} to {toCode} — Convert {fromName} to {toName}
    </h1>
  </div>
);

export default ConversionHero;
