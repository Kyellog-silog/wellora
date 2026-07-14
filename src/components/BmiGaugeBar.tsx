// Horizontal 5-stop gradient bar with a marker at the user's own BMI —
// matches the reference funnel's exact `.bmi-chart` gradient stops.
const MIN = 15;
const MAX = 40;
const SECTION_LINES = [20, 40, 60, 80];

export function BmiGaugeBar({ bmi }: { bmi: number }) {
  const pct = Math.min(Math.max(((bmi - MIN) / (MAX - MIN)) * 100, 0), 100);
  return (
    <div
      className="relative h-[50px] w-full rounded border border-black/80"
      style={{ background: 'linear-gradient(to right, #1B96CD, #009949, #FFBE0B, #D7263D, #8B1828)' }}
    >
      {SECTION_LINES.map((line) => (
        <div key={line} className="absolute inset-y-0 border-l border-dashed border-white" style={{ left: `${line}%` }} />
      ))}
      <div
        className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-black"
        style={{ left: `${pct}%` }}
      />
    </div>
  );
}
