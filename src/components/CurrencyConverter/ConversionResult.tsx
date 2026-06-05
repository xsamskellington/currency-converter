interface ConversionResultProps {
  defaultClassName: string;
  amount: number;
  converted: number;
  fromName: string;
  toName: string;
  fromCode: string;
  toCode: string;
  inverseRate: number;
  lastUpdated: string | null;
  loading: boolean;
  error: string | null;
}

const ConversionResult = ({
  defaultClassName,
  amount,
  converted,
  fromName,
  toName,
  fromCode,
  toCode,
  inverseRate,
  lastUpdated,
  loading,
  error,
}: ConversionResultProps) => (
  <>
    <div className={`${defaultClassName}__result-area`}>
      <div className={`${defaultClassName}__result`}>
        {loading && <p className={`${defaultClassName}__loading`}>Loading...</p>}
        {error && <p className={`${defaultClassName}__error`}>{error}</p>}
        {!loading && !error && (
          <>
            <p className={`${defaultClassName}__converted`}>
              {amount.toFixed(2)} {fromName} = <strong>{converted.toFixed(6)}</strong> {toName}
            </p>
            <p className={`${defaultClassName}__inverse`}>
              1 {toCode} = {inverseRate.toFixed(6)} {fromCode}
            </p>
          </>
        )}
      </div>

      <div className={`${defaultClassName}__disclaimer`}>
        <p>
          We use the mid-market rate for our Converter. This is for informational purposes only.
          You won&apos;t receive this rate when sending money.
        </p>
      </div>
    </div>

    {lastUpdated && (
      <p className={`${defaultClassName}__footer`}>
        <span className={`${defaultClassName}__underline`}>{fromName}</span> to{" "}
        <span className={`${defaultClassName}__underline`}>{toName}</span> conversion — Last updated {lastUpdated}
      </p>
    )}
  </>
);

export default ConversionResult;
