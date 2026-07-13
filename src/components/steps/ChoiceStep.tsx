import type { QuizStep } from '../../data/types';
import { RichText } from '../RichText';
import { Icon } from '../Icon';
import { Illustration } from '../Illustration';

interface Props {
  step: QuizStep;
  onSelect: (value: string) => void;
}

export function ChoiceStep({ step, onSelect }: Props) {
  const options = step.options ?? [];
  const isIconRow = options.length >= 2 && options.every((o) => o.icon && o.subtext);
  const isCardGrid = options.length === 2 && options.every((o) => o.emoji || o.icon);
  const illustration = step.illustration && <Illustration name={step.illustration} />;

  // Icon-row layout (e.g. alcohol frequency): icon on the left, label + small
  // detail line stacked on the right — matches the reference funnel's
  // float-left icon + <div>/<small> option structure.
  if (isIconRow) {
    return (
      <div className="flex flex-col gap-2">
        {illustration}
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className="flex w-full items-center gap-3 rounded border border-brand bg-white px-4 py-2 text-left text-brand transition hover:bg-brand hover:text-white active:scale-[0.99]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
              {opt.icon && <Icon name={opt.icon} />}
            </span>
            <span>
              <span className="block text-xl leading-[30px]">{opt.text}</span>
              <small className="block text-sm opacity-80">{opt.subtext}</small>
            </span>
          </button>
        ))}
      </div>
    );
  }

  // 2-column image/icon card grid (gender, sweets, snacks, quick, cost) —
  // matches the reference funnel's row/col-6 layout with its larger btn-lg
  // button style (20px text, 8/16px padding).
  if (isCardGrid) {
    return (
      <div className="flex flex-col gap-4">
        {illustration}
        <div className="grid grid-cols-2 gap-4">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onSelect(opt.value)}
              className="flex flex-col items-center gap-2 rounded border border-brand bg-white px-4 py-2 text-xl leading-[30px] text-brand shadow-sm transition hover:bg-brand hover:text-white active:scale-[0.98]"
            >
              {opt.emoji && <span className="text-5xl">{opt.emoji}</span>}
              {opt.icon && <Icon name={opt.icon} />}
              <span>
                <RichText text={opt.text} />
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Plain single-select list — matches the reference funnel's compact button style
  // (16px text, 6/12px padding, 4px radius), distinct from the larger btn-lg style.
  return (
    <div className="flex flex-col gap-2">
      {illustration}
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
