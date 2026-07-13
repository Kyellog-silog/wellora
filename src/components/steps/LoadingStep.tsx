import { useEffect, useState } from 'react';

interface Props {
  onDone: () => void;
}

const STAGES = [
  'Analyzing your body metrics',
  'Analyzing your meals & activity',
  'Analyzing your health profile',
  'Building your personalized plan',
];

const STAGE_MS = 1500;

export function LoadingStep({ onDone }: Props) {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (activeStage >= STAGES.length) {
      const t = setTimeout(onDone, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setActiveStage((s) => s + 1), STAGE_MS);
    return () => clearTimeout(t);
  }, [activeStage, onDone]);

  return (
    <div className="flex flex-col gap-5">
      {STAGES.map((label, i) => {
        const done = i < activeStage;
        const active = i === activeStage;
        return (
          <div key={label} className="text-left">
            <div className="mb-1 flex items-center justify-between text-sm font-medium text-ink/80">
              <span>{label}</span>
              {done && <span className="text-brand">✓</span>}
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-brand-light">
              <div
                className={`h-full rounded-full bg-brand transition-all ${
                  done ? 'w-full' : active ? 'w-full duration-[1.4s] ease-linear' : 'w-0'
                }`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
