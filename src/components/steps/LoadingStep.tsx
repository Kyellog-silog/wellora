import { useEffect } from 'react';

interface Props {
  onDone: () => void;
}

// Matches the reference funnel's four progress bars exactly: same colors,
// same 5s fill duration, same 4s stagger between starts (0s/4s/8s/12s — a
// total of 17s, matching the delayed "Continue" button it found on the
// generating screen).
const STAGES = [
  { label: 'Analysis of body parameters', color: '#219ebc', delay: 0 },
  { label: 'Analysis of meals and activities', color: '#023047', delay: 4 },
  { label: 'Health status analysis', color: '#ffb703', delay: 8 },
  { label: 'Preparing a personalized plan', color: '#fb8500', delay: 12 },
];

const FILL_SECONDS = 5;
const TOTAL_MS = (STAGES[STAGES.length - 1].delay + FILL_SECONDS) * 1000;

export function LoadingStep({ onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, TOTAL_MS);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="flex flex-col gap-5">
      {STAGES.map((stage) => (
        <div key={stage.label} className="text-center">
          <div className="mb-2 text-sm font-medium text-ink">{stage.label}</div>
          <div className="rounded-full bg-white px-[5px] py-0 shadow-sm">
            <div
              className="h-[15px] rounded-full shadow-[0_10px_40px_-10px_rgba(255,255,255,0.9)]"
              style={{
                backgroundColor: stage.color,
                animation: `load-bar ${FILL_SECONDS}s linear forwards`,
                animationDelay: `${stage.delay}s`,
                width: 0,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
