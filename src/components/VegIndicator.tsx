interface VegIndicatorProps {
  label?: boolean;
  className?: string;
}

export function VegIndicator({ label = false, className = '' }: VegIndicatorProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      title="Pure Vegetarian"
    >
      <span
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center border border-[#2C6E49] bg-[#FCFBF8]"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#2C6E49]" />
      </span>
      {label && (
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#2C6E49]">
          Vegetarian
        </span>
      )}
    </span>
  );
}
