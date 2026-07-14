// Vertical bar-chart comparison, matching the reference funnel's
// `.bar-chart-wrapper`/`.bar` structure and exact colors (#1B96CD / #D7263D)
// rather than a side-by-side pill layout.
const MAX_AGE = 80;

export function MetabolicAgeBars({ metabolicAge, realAge }: { metabolicAge: number; realAge: number }) {
  const metaPct = Math.min(Math.max((metabolicAge / MAX_AGE) * 100, 8), 100);
  const realPct = Math.min(Math.max((realAge / MAX_AGE) * 100, 8), 100);

  return (
    <div className="flex h-40 items-end justify-center gap-3">
      <div className="flex w-24 flex-col items-center justify-end">
        <span className="mb-1 text-lg font-bold text-ink">{metabolicAge}</span>
        <div
          className="flex w-full items-start justify-center rounded p-2 text-center text-xs font-bold text-white"
          style={{ height: `${metaPct}%`, backgroundColor: '#1B96CD' }}
        >
          Metabolic age
        </div>
      </div>
      <div className="flex w-24 flex-col items-center justify-end">
        <span className="mb-1 text-lg font-bold text-ink">{realAge}</span>
        <div
          className="flex w-full items-start justify-center rounded p-2 text-center text-xs font-bold text-white"
          style={{ height: `${realPct}%`, backgroundColor: '#D7263D' }}
        >
          Real age
        </div>
      </div>
    </div>
  );
}
