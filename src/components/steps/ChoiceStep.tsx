import type { QuizStep } from '../../data/types';

interface Props {
  step: QuizStep;
  onSelect: (value: string) => void;
}

// Steps with exactly 2 emoji options (currently just gender) render as a 2-column
// image card grid — matches the reference funnel's distinctive first-screen layout.
export function ChoiceStep({ step, onSelect }: Props) {
  const options = step.options ?? [];
  const isCardGrid = options.length === 2 && options.every((o) => o.emoji);

  if (isCardGrid) {
    return (
      <div className="grid grid-cols-2 gap-4">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className="flex flex-col items-center gap-2 rounded-xl border-2 border-brand/30 bg-white px-3 py-6 shadow-sm transition hover:border-brand hover:bg-brand-light active:scale-[0.98]"
          >
            <span className="text-5xl">{opt.emoji}</span>
            <span className="font-semibold text-brand-dark">{opt.text}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onSelect(opt.value)}
          className="w-full rounded-xl border-2 border-brand/30 bg-white px-5 py-4 text-center font-medium text-brand-dark shadow-sm transition hover:border-brand hover:bg-brand-light active:scale-[0.99]"
        >
          {opt.emoji && <span className="mr-2">{opt.emoji}</span>}
          {opt.text}
        </button>
      ))}
    </div>
  );
}
