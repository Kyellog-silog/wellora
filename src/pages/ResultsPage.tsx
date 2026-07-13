import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../state/quizStore';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import {
  bmiCategory,
  calcBmi,
  dailyCalorieTarget,
  dailyWaterTargetMl,
  healthyWeightRange,
  lifestyleScore,
  metabolicAge,
  projectedGoalDate,
} from '../lib/results';
import { PLANS } from '../data/plans';

const INHIBITORS = [
  {
    pct: 93,
    title: 'Getting your calorie intake wrong',
    body: "The secret is a moderate, sustainable calorie deficit. Eating too little triggers hunger and snacking, and slows your metabolism down. Don't skip meals — make sure your body gets enough fuel.",
  },
  {
    pct: 91,
    title: 'Blood sugar spikes',
    body: 'Big swings in blood sugar come from high-glycemic foods — sweets, juice, soda, fast food, alcohol. Keeping levels steady curbs cravings, boosts energy, and improves sleep.',
  },
  {
    pct: 89,
    title: 'Not drinking enough water',
    body: 'The body often confuses thirst with hunger. Counterintuitively, drinking too little water leads to water retention — and weight gain.',
  },
];

export function ResultsPage() {
  const navigate = useNavigate();
  const answers = useQuizStore((s) => s.answers);

  useEffect(() => {
    if (!answers.weight || !answers.height) navigate('/', { replace: true });
  }, [answers, navigate]);

  if (!answers.weight || !answers.height) return null;

  const age = Number(answers.age) || 30;
  const height = Number(answers.height) || 170;
  const weight = Number(answers.weight) || 78;
  const targetWeight = Number(answers.targetWeight) || Math.round(weight * 0.9);
  const name = (answers.name as string) || 'there';

  const bmi = calcBmi(weight, height);
  const [minW, maxW] = healthyWeightRange(height);
  const calories = dailyCalorieTarget({ age, height, weight, targetWeight, activityLevel: answers.activityLevel as string });
  const water = dailyWaterTargetMl(weight);
  const metaAge = metabolicAge(age, answers.activityLevel as string);
  const score = lifestyleScore(answers);
  const goalDate = projectedGoalDate(weight, targetWeight);
  const goalDateStr = goalDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="min-h-screen bg-tint">
      <Header />
      <main className="mx-auto w-full max-w-md px-5 py-8">
        <h1 className="mb-6 text-center text-2xl font-bold text-ink">Your results</h1>

        <div className="mb-6 grid grid-cols-3 gap-3 text-center">
          <StatTile label="Age" value={String(age)} />
          <StatTile label="Height (cm)" value={String(height)} />
          <StatTile label="Weight (kg)" value={String(weight)} />
        </div>

        <Card>
          <h2 className="mb-1 font-semibold text-ink">Your current BMI</h2>
          <p className="mb-1 text-3xl font-bold text-brand">{bmi.toFixed(1)}</p>
          <p className="mb-2 text-sm font-medium text-accent">{bmiCategory(bmi)}</p>
          <p className="text-sm text-muted">
            At your age and height, a healthy weight range is between {minW} and {maxW} kg.
          </p>
        </Card>

        <Card>
          <h2 className="mb-1 font-semibold text-ink">Your metabolic age</h2>
          <div className="flex items-center justify-between text-sm text-muted">
            <span>Metabolic age: <strong className="text-ink">{metaAge}</strong></span>
            <span>Real age: <strong className="text-ink">{age}</strong></span>
          </div>
        </Card>

        <Card>
          <h2 className="mb-1 font-semibold text-ink">Healthy lifestyle score</h2>
          <p className="mb-1 text-2xl font-bold text-brand">{score} / 10</p>
          <p className="text-sm text-muted">The higher the score, the healthier your current habits.</p>
        </Card>

        <div className="mb-6 grid grid-cols-2 gap-3">
          <Card>
            <h3 className="mb-1 text-sm font-semibold text-ink/70">Daily calorie target</h3>
            <p className="text-xl font-bold text-brand">{calories} kcal</p>
          </Card>
          <Card>
            <h3 className="mb-1 text-sm font-semibold text-ink/70">Daily water target</h3>
            <p className="text-xl font-bold text-brand">{water} ml</p>
          </Card>
        </div>

        <h2 className="mb-3 mt-8 text-lg font-bold text-ink">
          {name}, here are your biggest obstacles to losing weight
        </h2>
        <div className="mb-6 flex flex-col gap-3">
          {INHIBITORS.map((inh, i) => (
            <div key={inh.title} className="rounded-xl border-l-4 border-accent bg-white p-4 shadow-sm text-left">
              <div className="mb-1 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-sm font-bold text-accent">{inh.pct}% match</span>
              </div>
              <h3 className="mb-1 font-semibold text-ink">{inh.title}</h3>
              <p className="text-sm text-muted">{inh.body}</p>
            </div>
          ))}
        </div>

        <Card>
          <p className="mb-1 text-sm text-muted">
            Losing weight isn’t easy, but you’re on the right track. Only 1 in 8 people make it this far —
            don’t give up, we’re here to help.
          </p>
          <p className="text-2xl font-bold text-brand">94%</p>
          <p className="text-sm text-muted">of people like you reached their goal in under 4 weeks.</p>
        </Card>

        <Card>
          <p className="mb-2 text-sm font-semibold text-ink">
            With a Wellora diet &amp; training plan, you could reach {targetWeight} kg by {goalDateStr}!
          </p>
          <ul className="list-inside list-disc text-sm text-muted">
            <li>Lose 5–10 kg in your first month</li>
            <li>Start fitting into clothes 2 sizes smaller</li>
            <li>More energy, better sleep, fewer cravings</li>
          </ul>
        </Card>

        <h2 className="mb-4 mt-8 text-center text-xl font-bold text-ink">Choose your plan</h2>
        <div className="flex flex-col gap-4">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl border-2 bg-white p-5 shadow-sm ${
                plan.highlighted ? 'border-brand' : 'border-brand/20'
              }`}
            >
              {plan.highlighted && (
                <span className="mb-2 inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-lg font-bold text-ink">{plan.name}</h3>
              <p className="mb-2 text-sm text-muted">{plan.description}</p>
              <div className="mb-3 flex items-baseline gap-2">
                <span className="text-sm text-muted-light line-through">€{plan.originalPrice}</span>
                <span className="text-2xl font-bold text-brand">€{plan.price}</span>
              </div>
              <ul className="mb-4 list-inside list-disc text-sm text-muted">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <button
                onClick={() => navigate(`/checkout?plan=${plan.id}`)}
                className="w-full rounded-xl bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark"
              >
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="mb-4 rounded-xl bg-white p-4 text-left shadow-sm">{children}</div>;
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-3 shadow-sm">
      <p className="text-lg font-bold text-brand">{value}</p>
      <p className="text-xs text-muted-light">{label}</p>
    </div>
  );
}
