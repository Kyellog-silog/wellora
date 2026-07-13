interface Props {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: Props) {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div className="h-2 w-full bg-white/60">
      <div
        className="h-full bg-brand transition-all duration-300 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
