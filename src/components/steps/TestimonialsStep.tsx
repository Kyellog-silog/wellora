import type { QuizStep } from '../../data/types';

interface Props {
  step: QuizStep;
  onContinue: () => void;
}

export function TestimonialsStep({ step, onContinue }: Props) {
  return (
    <div className="bg-white p-[25px] text-center">
      {step.heading && (
        <h4 className="mb-3 text-2xl font-semibold leading-[1.2] text-navy">{step.heading}</h4>
      )}
      <div className="mb-4 flex flex-col gap-4">
        {step.testimonials?.map((t) => (
          <div key={t.name} className="text-left">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-semibold text-ink">{t.name}</span>
              <span className="rounded-full bg-brand-light px-2 py-0.5 text-xs font-semibold text-brand-dark">
                {t.result}
              </span>
            </div>
            <p className="text-base leading-6 text-ink">“{t.quote}”</p>
          </div>
        ))}
      </div>
      <button
        onClick={onContinue}
        className="w-full rounded border border-brand bg-brand px-3 py-1.5 text-base font-normal leading-6 text-white transition hover:bg-brand-dark"
      >
        Continue
      </button>
    </div>
  );
}
