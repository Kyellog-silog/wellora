import { useState } from 'react';
import type { QuizStep } from '../../data/types';

interface Props {
  step: QuizStep;
  onContinue: (value: string) => void;
}

export function TextInputStep({ step, onContinue }: Props) {
  const [value, setValue] = useState('');

  return (
    <div className="flex flex-col gap-4">
      <textarea
        placeholder={step.placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={4}
        className="w-full rounded-xl border-2 border-brand/30 bg-white px-4 py-3 text-ink outline-none focus:border-brand"
      />
      <button
        onClick={() => onContinue(value)}
        className="w-full rounded-xl bg-brand px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
      >
        Continue
      </button>
      <button
        onClick={() => onContinue('')}
        className="text-sm font-medium text-muted-light underline underline-offset-2"
      >
        Skip — nothing to exclude
      </button>
    </div>
  );
}
