import { useState } from 'react';
import type { QuizStep } from '../../data/types';

interface Props {
  step: QuizStep;
  onContinue: (values: string[]) => void;
}

// Matches the reference funnel's checkbox-option style exactly: btn-lg sizing
// (20px text, 8/16px padding, ~5px radius) and a plain native checkbox glyph
// rather than a custom-drawn indicator.
export function MultiChoiceStep({ step, onContinue }: Props) {
  const [selected, setSelected] = useState<string[]>([]);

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
            className={`w-full rounded-[5px] border border-brand px-4 py-2 text-center text-xl font-normal leading-[30px] transition ${
              active ? 'bg-brand text-white' : 'bg-white text-brand hover:bg-brand hover:text-white'
            }`}
          >
            <input type="checkbox" checked={active} readOnly className="mr-2 align-middle" />
            {opt.text}
          </button>
        );
      })}
      <button
        onClick={() => onContinue(selected)}
        className="mt-1 w-full rounded-[5px] border border-brand bg-brand px-4 py-2 text-xl font-normal leading-[30px] text-white transition hover:bg-brand-dark"
      >
        Continue
      </button>
    </div>
  );
}
