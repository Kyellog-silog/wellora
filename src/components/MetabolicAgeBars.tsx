// Vertical bar-chart comparison, matching the reference funnel's
// `.bar-chart-wrapper`/`.bar` structure and exact colors (#1B96CD / #D7263D)
// rather than a side-by-side pill layout.
const MAX_AGE = 80;

export function MetabolicAgeBars({ metabolicAge, realAge }: { metabolicAge: number; realAge: number }) {
  const metaPct = Math.min(Math.max((metabolicAge / MAX_AGE) * 100, 8), 100);
  const realPct = Math.min(Math.max((realAge / MAX_AGE) * 100, 8), 100);

  return (
    <div className="flex h-40 justify-center gap-3">
      <div className="flex w-24 flex-col items-center">
        <span className="mb-2 text-lg font-bold text-ink">{metabolicAge}</span>
        {/* bg-slate-100 track shows the full 0-80 scale so a modest value
            reads as "partly filled bar", not blank/unrendered space. */}
        <div className="relative w-full flex-1 overflow-hidden rounded bg-slate-100">
          <div
            className="absolute bottom-0 flex w-full items-start justify-center rounded p-2 text-center text-xs font-bold text-white"
            style={{ height: `${metaPct}%`, backgroundColor: '#1B96CD' }}
          >
            Metabolic age
          </div>
        </div>
      </div>
      <div className="flex w-24 flex-col items-center">
        <span className="mb-2 text-lg font-bold text-ink">{realAge}</span>
        <div className="relative w-full flex-1 overflow-hidden rounded bg-slate-100">
          <div
            className="absolute bottom-0 flex w-full items-start justify-center rounded p-2 text-center text-xs font-bold text-white"
            style={{ height: `${realPct}%`, backgroundColor: '#D7263D' }}
          >
            Real age
          </div>
        </div>
      </div>
    </div>
  );
}
