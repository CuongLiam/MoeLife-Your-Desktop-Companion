interface ProgressBarProps {
  value: number;
  max?: number;
  colorClass?: string;
  trackClass?: string;
  heightClass?: string;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  colorClass = "bg-[#8e7cff]",
  trackClass = "bg-[#ece8fa] dark:bg-white/10",
  heightClass = "h-[9px]",
  className = "",
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      className={`relative overflow-hidden rounded-full ${trackClass} ${heightClass} ${className}`}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${colorClass}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
