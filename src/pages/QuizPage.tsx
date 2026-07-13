import { useNavigate } from 'react-router-dom';
import { quizSteps, TOTAL_STEPS } from '../data/quizSteps';
import { useQuizStore } from '../state/quizStore';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { ChoiceStep } from '../components/steps/ChoiceStep';
import { MultiChoiceStep } from '../components/steps/MultiChoiceStep';
import { AgreeStep } from '../components/steps/AgreeStep';
import { InfoStep } from '../components/steps/InfoStep';
import { TestimonialsStep } from '../components/steps/TestimonialsStep';
import { NumbersStep, type NumbersValue } from '../components/steps/NumbersStep';
import { TextInputStep } from '../components/steps/TextInputStep';
import { LoadingStep } from '../components/steps/LoadingStep';
import { LeadCaptureStep } from '../components/steps/LeadCaptureStep';

export function QuizPage() {
  const navigate = useNavigate();
  const { stepIndex, setAnswer, setAnswers, next, back } = useQuizStore();
  const step = quizSteps[stepIndex];

  function goNext() {
    if (stepIndex >= TOTAL_STEPS - 1) {
      navigate('/results');
    } else {
      next(TOTAL_STEPS);
    }
  }

  function renderStep() {
    switch (step.kind) {
      case 'choice':
        return (
          <ChoiceStep
            step={step}
            onSelect={(value) => {
              if (step.field) setAnswer(step.field, value);
              goNext();
            }}
          />
        );
      case 'multiChoice':
        return (
          <MultiChoiceStep
            step={step}
            onContinue={(values) => {
              if (step.field) setAnswer(step.field, values);
              goNext();
            }}
          />
        );
      case 'agree':
        return (
          <AgreeStep
            onSelect={(value) => {
              if (step.field) setAnswer(step.field, value);
              goNext();
            }}
          />
        );
      case 'info':
        return <InfoStep onContinue={goNext} />;
      case 'testimonials':
        return <TestimonialsStep step={step} onContinue={goNext} />;
      case 'textInput':
        return (
          <TextInputStep
            step={step}
            onContinue={(value) => {
              if (step.field) setAnswer(step.field, value);
              goNext();
            }}
          />
        );
      case 'numbers':
        return (
          <NumbersStep
            onContinue={(values: NumbersValue) => {
              setAnswers({
                age: values.age,
                height: values.height,
                weight: values.weight,
                targetWeight: values.targetWeight,
              });
              goNext();
            }}
          />
        );
      case 'loading':
        return <LoadingStep onDone={goNext} />;
      case 'leadCapture':
        return (
          <LeadCaptureStep
            onSubmit={(name, email) => {
              setAnswers({ name, email });
              navigate('/results');
            }}
          />
        );
      default:
        return null;
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-tint">
      <Header />
      <ProgressBar current={stepIndex} total={TOTAL_STEPS} />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-[15px] py-8">
        {stepIndex > 0 && step.kind !== 'loading' && (
          <button
            onClick={back}
            aria-label="Go back"
            className="mb-4 self-start text-2xl leading-none text-muted-light hover:text-ink"
          >
            ←
          </button>
        )}
        {step.heading && (
          <h1 className="mb-4 text-center text-2xl font-medium leading-[1.2] text-ink">{step.heading}</h1>
        )}
        {step.subtext && (
          <p className="mb-4 text-center text-xl font-light leading-[30px] text-ink">{step.subtext}</p>
        )}
        <div className="flex-1">{renderStep()}</div>
      </main>
      <Footer />
    </div>
  );
}
