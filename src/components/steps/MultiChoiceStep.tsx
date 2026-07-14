import { useState } from 'react';
import type { QuizStep } from '../../data/types';

interface Props {
  step: QuizStep;
  onContinue: (values: string[]) => void;
}

// Matches the reference funnel's checkbox-option style exactly, including a
// plain native checkbox glyph rather than a custom-drawn indicator. Most
// multi-select steps use the larger btn-lg style (20px text, 8/16px padding);
// a couple (e.g. "past weight-loss methods") use the compact 16px style
// instead — controlled by step.compact.
export function MultiChoiceStep({ step, onContinue }: Props) {
  const [selected, setSelected] = useState<string[]>([]);
  const sizeClasses = step.compact
    ? 'rounded px-3 py-1.5 text-base leading-6'
    : 'rounded-[5px] px-4 py-2 text-xl leading-[30px]';

  function toggle(value: string) {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {step.options?.map((opt) => {
        const active = selected.includes(opt.value);
        return (
          <button
            key={opt.value}
            onClick={() => toggle(opt.value)}
            aria-pressed={active}
            className={`w-full border border-brand text-center font-normal transition ${sizeClasses} ${
              active ? 'bg-brand text-white' : 'bg-white text-brand hover:bg-brand hover:text-white'
            }`}
          >
            <input
              type="checkbox"
              checked={active}
              readOnly
              tabIndex={-1}
              aria-hidden="true"
              className="mr-2 align-middle"
            />
            {opt.text}
          </button>
        );
      })}
      <button
        onClick={() => onContinue(selected)}
        className={`mt-1 w-full border border-brand bg-brand font-normal text-white transition hover:bg-brand-dark ${sizeClasses}`}
      >
        Continue
      </button>
    </div>
  );
}
