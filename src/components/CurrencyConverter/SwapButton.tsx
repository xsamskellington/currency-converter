interface SwapButtonProps {
  defaultClassName: string;
  onClick: () => void;
}

const SwapButton = ({ defaultClassName, onClick }: SwapButtonProps) => (
  <button
    className={`${defaultClassName}__swap`}
    onClick={onClick}
    aria-label="Swap currencies"
    type="button"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8a9 9 0 0 1 15.9-1.8M3 8H7m-4 0V4" />
      <path d="M21 16a9 9 0 0 1-15.9 1.8M21 16h-4m4 0v4" />
      <text x="12" y="12" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="bold" stroke="none" fill="currentColor" fontFamily="sans-serif">$</text>
    </svg>
  </button>
);

export default SwapButton;
