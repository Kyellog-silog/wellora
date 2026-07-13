import { useState } from 'react';
import type { QuizStep } from '../../data/types';

interface Props {
  step: QuizStep;
  onContinue: (values: string[]) => void;
}

export function MultiChoiceStep({ step, onContinue }: Props) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(value: string) {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {step.options?.map((opt) => {
        const active = selected.includes(opt.value);
        return (
          <button
            key={opt.value}
            onClick={() => toggle(opt.value)}
            className={`w-full rounded-xl border-2 px-5 py-4 text-center font-medium shadow-sm transition active:scale-[0.99] ${
              active
                ? 'border-brand bg-brand-light text-brand-dark'
                : 'border-brand/30 bg-white text-brand-dark hover:border-brand'
            }`}
          >
            <span className="mr-2 inline-block h-4 w-4 rounded border-2 border-current align-middle">
              {active && <span className="block h-full w-full scale-75 rounded-sm bg-current" />}
            </span>
            {opt.text}
          </button>
        );
      })}
      <button
        onClick={() => onContinue(selected)}
        className="mt-2 w-full rounded-xl bg-brand px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
      >
        Continue
      </button>
    </div>
  );
}
