import type { QuizStep } from '../../data/types';
import { RichText } from '../RichText';
import { BmiRiskChart } from '../BmiRiskChart';
import { useQuizStore } from '../../state/quizStore';
import { calcBmi } from '../../lib/results';

interface Props {
  step: QuizStep;
  onContinue: () => void;
}

// Info/interstitial screens sit inside a plain white card (25px padding, no
// radius/shadow — matches the reference funnel's `.step-add-info` wrapper).
// Headings are navy by default; warning/caution screens (low water, BMI) use
// red instead, matching the reference funnel's `.text-red` class.
export function InfoStep({ step, onContinue }: Props) {
  const headingColorClass = step.headingColor === 'red' ? 'text-warning' : 'text-navy';
  const answers = useQuizStore((s) => s.answers);
  const bmi =
    step.showBmiChart && answers.height && answers.weight
      ? calcBmi(Number(answers.weight), Number(answers.height))
      : null;

  return (
    <div className="bg-white p-[25px] text-center">
      {step.heading && (
        <h4 className={`mb-3 text-2xl font-semibold leading-[1.2] ${headingColorClass}`}>
          {step.heading}
        </h4>
      )}
      {step.subtext && (
        <p className="mb-4 text-base leading-6 text-ink">
          <RichText text={step.subtext} />
        </p>
      )}
      {step.list && (
        <ul className="mb-4 list-inside list-disc space-y-1 text-left text-base leading-6 text-ink">
          {step.list.map((item) => (
            <li key={item.bold}>
              <strong>{item.bold}</strong> {item.text}
            </li>
          ))}
        </ul>
      )}
      {step.subtext2 && (
        <p className="mb-4 text-base leading-6 text-ink">
          <RichText text={step.subtext2} />
        </p>
      )}
      {step.subtext3 && (
        <p className="mb-4 text-base leading-6 text-ink">
          <RichText text={step.subtext3} />
        </p>
      )}
      {step.redCaption && <p className="mb-2 text-base text-warning">{step.redCaption}</p>}
      {bmi !== null && (
        <div className="mb-4">
          <BmiRiskChart bmi={bmi} />
        </div>
      )}
      <button
        onClick={onContinue}
        className="w-full rounded border border-brand bg-brand px-3 py-1.5 text-base font-normal leading-6 text-white transition hover:bg-brand-dark"
      >
        Continue
      </button>
    </div>
  );
}
