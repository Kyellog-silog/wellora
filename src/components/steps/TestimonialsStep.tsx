import type { QuizStep } from '../../data/types';

interface Props {
  step: QuizStep;
  onContinue: () => void;
}

// Matches the reference funnel's `.testimonial-quote` card exactly: gray
// bubble (not white), quote then a plain "- Name" signature below it, no
// badge/pill — that was an embellishment, not something in the source.
export function TestimonialsStep({ step, onContinue }: Props) {
  return (
    <div className="bg-white p-[25px] text-center">
      {step.heading && <h5 className="mb-6 text-xl leading-[1.2] text-ink">{step.heading}</h5>}
      <div className="mb-4 flex flex-col gap-4">
        {step.testimonials?.map((t) => (
          <div key={t.name} className="rounded-[10px] bg-slate-200/70 px-[15px] py-[7px]">
            <p className="mb-2 text-[17.6px] leading-snug text-ink">“{t.quote}”</p>
            <p className="text-base text-ink">- {t.name}</p>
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
