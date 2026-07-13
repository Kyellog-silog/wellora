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
        className="w-full rounded border border-brand/40 bg-white px-3 py-1.5 text-base text-ink outline-none focus:border-brand"
      />
      <button
        onClick={() => onContinue(value)}
        className="w-full rounded-[5px] border border-brand bg-brand px-4 py-2 text-xl font-normal leading-[30px] text-white transition hover:bg-brand-dark"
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
