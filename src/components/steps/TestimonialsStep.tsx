import type { QuizStep } from '../../data/types';

interface Props {
  step: QuizStep;
  onContinue: () => void;
}

export function TestimonialsStep({ step, onContinue }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {step.testimonials?.map((t) => (
        <div key={t.name} className="rounded-xl border border-brand/20 bg-white p-4 shadow-sm text-left">
          <div className="mb-1 flex items-center justify-between">
            <span className="font-semibold text-ink">{t.name}</span>
            <span className="rounded-full bg-brand-light px-2 py-0.5 text-xs font-semibold text-brand-dark">
              {t.result}
            </span>
          </div>
          <p className="text-sm text-ink/70">“{t.quote}”</p>
        </div>
      ))}
      <button
        onClick={onContinue}
        className="mt-2 w-full rounded-[5px] border border-brand bg-brand px-4 py-2 text-xl font-normal leading-[30px] text-white transition hover:bg-brand-dark"
      >
        Continue
      </button>
    </div>
  );
}
