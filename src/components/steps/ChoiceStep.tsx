import type { QuizStep } from '../../data/types';
import { RichText } from '../RichText';

interface Props {
  step: QuizStep;
  onSelect: (value: string) => void;
}

// Steps with exactly 2 emoji options (currently just gender) render as a 2-column
// image card grid — matches the reference funnel's distinctive first-screen layout,
// which also uses its larger "btn-lg" button style (20px text, 8/16px padding).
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
            className="flex flex-col items-center gap-2 rounded border border-brand bg-white px-4 py-2 text-xl leading-[30px] text-brand shadow-sm transition hover:bg-brand hover:text-white active:scale-[0.98]"
          >
            <span className="text-5xl">{opt.emoji}</span>
            <span><RichText text={opt.text} /></span>
          </button>
        ))}
      </div>
    );
  }

  // Plain single-select list — matches the reference funnel's compact button style
  // (16px text, 6/12px padding, 4px radius), distinct from the larger btn-lg style.
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onSelect(opt.value)}
          className="w-full rounded border border-brand bg-white px-3 py-1.5 text-center text-base font-normal leading-6 text-brand transition hover:bg-brand hover:text-white active:scale-[0.99]"
        >
          {opt.emoji && <span className="mr-2">{opt.emoji}</span>}
          <RichText text={opt.text} />
        </button>
      ))}
    </div>
  );
}
