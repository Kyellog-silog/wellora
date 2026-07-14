// Horizontal green-to-red gradient bar with a marker at the user's own BMI.
const MIN = 15;
const MAX = 40;

export function BmiGaugeBar({ bmi }: { bmi: number }) {
  const pct = Math.min(Math.max(((bmi - MIN) / (MAX - MIN)) * 100, 0), 100);
  return (
    <div className="relative h-3.5 w-full rounded-full" style={{
      background: 'linear-gradient(90deg, #22c55e 0%, #22c55e 25%, #eab308 45%, #f97316 65%, #dc2626 100%)',
    }}>
      <div
        className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ink shadow"
        style={{ left: `${pct}%` }}
      />
    </div>
  );
}
