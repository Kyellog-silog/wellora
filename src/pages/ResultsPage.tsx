import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../state/quizStore';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BmiGaugeBar } from '../components/BmiGaugeBar';
import { MetabolicAgeBars } from '../components/MetabolicAgeBars';
import { LifestyleArcGauge } from '../components/LifestyleArcGauge';
import { CalendarIllustration } from '../components/CalendarIllustration';
import { Illustration } from '../components/Illustration';
import { Icon, type IconKey } from '../components/Icon';
import { RichText } from '../components/RichText';
import { Faq } from '../components/Faq';
import {
  bmiCategory,
  bmiCategoryColor,
  calcBmi,
  dailyCalorieTarget,
  dailyWaterTargetMl,
  healthyWeightRange,
  lifestyleScore,
  metabolicAge,
  projectedGoalDate,
} from '../lib/results';
import { PLANS, PROMO_END_DATE } from '../data/plans';

const INHIBITORS = [
  {
    pct: 95,
    title: 'Getting your calorie intake wrong',
    body: "The secret is a moderate, sustainable calorie deficit. Eating too little triggers hunger and snacking, and slows your metabolism down. Don't skip meals — make sure your body gets enough fuel.",
  },
  {
    pct: 92,
    title: 'Blood sugar spikes',
    body: 'Big swings in blood sugar come from high-glycemic foods — sweets, juice, soda, fast food, alcohol. Keeping levels steady curbs cravings, boosts energy, and improves sleep.',
  },
  {
    pct: 90,
    title: 'Not drinking enough water',
    body: 'The body often confuses thirst with hunger. Counterintuitively, drinking too little water leads to water retention — and weight gain.',
  },
];

const BENEFIT_ROWS: [IconKey, string][] = [
  ['scale', 'Lose the extra weight'],
  ['checklist', 'Feel better'],
  ['water-drop', 'Shed excess water weight'],
  ['muscle', 'Tone your muscles'],
  ['no-pills', 'Flush out toxins'],
  ['coffee-cup', 'Have more energy'],
  ['heart-rate', 'Improve your health'],
  ['hand-heart', 'More vitality and confidence'],
];

const EBOOK_ITEMS = [
  'A custom plan of **4 tasty meals a day** for **14, 30, or 60 days**, with **excluded ingredients and the right calorie content** for your goal already worked out.',
  '**Easy-to-make recipes** with precisely calculated ingredient weights.',
  '**A personalized workout plan** based on your ability and preferences.',
  '**Practical tips** for staying on track in unusual situations — traveling, a party, and so on.',
  '**Recommendations** for supplements that can speed up and support reaching your goals.',
  '**A weekly shopping list**, so you can quickly and easily buy everything you need.',
  '**A self-tracking journal** to monitor your own progress.',
];

const HOW_IT_WORKS = [
  { icon: '📅', title: 'Choose your plan', body: 'Pick a 14, 30, or 60-day plan and give us your delivery details.' },
  {
    icon: '📋',
    title: 'Personalization',
    body: 'Based on the quiz you just completed, we calculate your plan’s calorie content and build meals around your preferences and needs.',
  },
  {
    icon: '🚫',
    title: 'Excluded ingredients',
    body: 'You won’t eat anything you don’t want or don’t like — we swap out excluded ingredients for others that still fit your goal.',
  },
  {
    icon: '📬',
    title: 'Plan delivery',
    body: 'Your personalized plan is ready 1-2 business days after ordering, sent as an eBook to the email address you provide.',
  },
];

const RESULTS_TESTIMONIALS = [
  { name: 'Giulia', result: '-6 kg in 2 months', quote: 'I don’t believe in miracle diets — I’ve tried everything and paid for it with my health. With Wellora I reached my goal and feel great and in tune with my body, without a monotonous life of yogurt and fruit like other diets. I wasn’t hungry for a single moment!' },
  { name: 'Davide', result: '-5 kg in 1 month', quote: 'I gained 8kg during the pandemic and started looking for ready-made diets online. I found very few, and even spent over €100. When I found this and saw the price for the training and diet plan, I couldn’t believe it. I bought it out of curiosity for one month — lost 5kg right after. Still on it 5 months later.' },
  { name: 'Chiara', result: '-10 kg in 2 months', quote: 'One word: finally. I knew losing weight wouldn’t be easy, but from the moment I tried Wellora everything went smoothly. Simple recipes, simple rules, simple ingredients. The weight from lockdown is gone, and I actually enjoy cooking now — a real, lasting change for me.' },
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
    <div className="min-h-screen bg-white">
      <Header />

      <div className="bg-tint">
      <main className="mx-auto w-full max-w-5xl px-5 py-8">
        <h1 className="mb-6 text-center text-2xl font-bold text-ink">Your results</h1>

        <div className="mx-auto mb-6 grid max-w-2xl grid-cols-3 gap-3 text-center">
          <StatTile label="Age" value={String(age)} />
          <StatTile label="Height (cm)" value={String(height)} />
          <StatTile label="Weight (kg)" value={String(weight)} />
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <h2 className="mb-3 font-semibold text-ink">Your current BMI</h2>
            <BmiGaugeBar bmi={bmi} />
            <p className="mb-1 mt-3 text-3xl font-bold text-ink">{bmi.toFixed(1)}</p>
            <p className="mb-2 text-sm font-bold" style={{ color: bmiCategoryColor(bmi) }}>
              {bmiCategory(bmi)}
            </p>
            <p className="mb-2 text-sm text-muted">
              At your age and height, a healthy weight is between {minW} and {maxW} kg.
            </p>
            <p className="text-sm text-navy">BMI (Body Mass Index) is the basic measure of body weight.</p>
          </Card>

          <Card>
            <h2 className="mb-3 font-semibold text-ink">Your metabolic age</h2>
            <MetabolicAgeBars metabolicAge={metaAge} realAge={age} />
            <p className="mt-2 text-sm text-muted">
              Metabolic age reflects how healthy your body is relative to your real age.
            </p>
          </Card>

          <Card>
            <h2 className="mb-1 font-semibold text-ink">Healthy lifestyle score</h2>
            <LifestyleArcGauge score={score} />
            <p className="text-sm text-muted">The higher the score, the healthier your current habits.</p>
          </Card>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <h3 className="mb-1 text-sm font-semibold text-muted">Daily calorie target</h3>
            <p className="text-xl font-bold text-brand">{calories} kcal</p>
          </Card>
          <Card>
            <h3 className="mb-1 text-sm font-semibold text-muted">Daily water target</h3>
            <p className="text-xl font-bold text-brand">{water} ml</p>
          </Card>
        </div>

        <h2 className="mb-1 mt-8 text-center text-lg font-bold text-warning">
          {name}, here are your biggest obstacles to losing weight
        </h2>
        <p className="mb-3 text-center text-sm text-warning">(the so-called weight-loss inhibitors)</p>
        <div className="mb-2 grid grid-cols-1 gap-4 md:grid-cols-3">
          {INHIBITORS.map((inh, i) => (
            <div key={inh.title} className="rounded-xl bg-warning p-4 text-left text-white shadow-sm">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-2xl font-bold">{i + 1}</span>
                <span className="text-sm font-bold">{inh.pct}% *</span>
              </div>
              <h3 className="mb-1 font-semibold">{inh.title}</h3>
              <p className="mb-2 text-sm opacity-90">{inh.body}</p>
              <p className="text-sm font-semibold">
                In your case: {inh.title.includes('calorie') ? `${calories} kcal/day.` : inh.title.includes('water') ? `${water} ml/day.` : 'this applies to you.'}
              </p>
            </div>
          ))}
        </div>
        <p className="mb-2 text-center text-xs text-muted">
          * — match indicator: how likely this particular inhibitor is to be blocking your weight loss.
        </p>
      </main>
      </div>

      <div className="bg-white">
      <main className="mx-auto w-full max-w-5xl px-5 py-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-4 rounded-xl bg-brand p-4 text-center text-white shadow-sm">
            <h3 className="mb-1 font-semibold">Well done!</h3>
            <p className="text-sm">
              Losing weight isn’t easy, but you’re on the right track. Only <strong>1 in 8</strong> people make
              it this far — don’t give up, we’re here to help.
            </p>
          </div>

          <Card>
            <p className="mb-1 text-2xl font-bold text-brand">94%</p>
            <p className="text-sm text-muted">
              of people like you reached their goal <span className="text-navy">in under 4 weeks</span>.
            </p>
          </Card>

          <p className="mb-3 mt-8 text-center text-sm text-ink">
            <span className="underline">Our advice:</span> use the Wellora diet &amp; training program
          </p>
          <Card>
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <CalendarIllustration date={goalDate} note={`${name}: ${targetWeight} kg`} />
              <p className="text-center text-2xl font-light text-ink sm:text-left">
                With the Wellora diet &amp; training program you can reach {targetWeight} kg already{' '}
                <span className="font-semibold text-brand">{goalDateStr}</span>!
              </p>
            </div>
          </Card>
        </div>

        <h2 className="mb-4 mt-8 text-center text-lg font-bold text-ink">
          From your very first month using Wellora:
        </h2>
        <div className="mx-auto mb-4 grid max-w-2xl grid-cols-3 gap-2 text-center">
          <div>
            <Illustration name="on-scale" />
            <p className="mt-2 text-xs font-bold text-ink">
              LOSE <span className="text-warning">5 TO 10 KG</span>
            </p>
          </div>
          <div>
            <Illustration name="at-mirror" />
            <p className="mt-2 text-xs font-bold text-ink">
              FIT INTO CLOTHES <span className="text-warning">2 SIZES SMALLER</span>
            </p>
          </div>
          <div>
            <Illustration name="with-friends" />
            <p className="mt-2 text-xs font-bold text-ink">
              <span className="text-warning">MAKE FRIENDS, FAMILY, AND NEIGHBORS JEALOUS</span>
            </p>
          </div>
        </div>
        <p className="mb-4 text-center text-sm font-semibold text-ink">Plus:</p>
        <div className="mx-auto mb-6 grid max-w-3xl grid-cols-1 gap-4 text-left text-sm text-ink sm:grid-cols-2 md:grid-cols-4">
          {BENEFIT_ROWS.map(([icon, label]) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-muted" aria-hidden="true">
                <Icon name={icon} />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <p className="mb-6 mt-6 text-center text-sm font-bold text-ink">
          AND WHAT’S MORE, NO ONE WILL BELIEVE YOU’VE ONLY BEEN DIETING{' '}
          <span className="text-warning">FOR ONE MONTH!</span>
        </p>

        <h2 className="mb-3 text-center text-lg font-bold text-ink">
          In the Wellora eBook prepared just for you, you’ll get:
        </h2>
        <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {EBOOK_ITEMS.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-xl bg-slate-200/70 p-4 text-left text-sm text-ink">
              <span className="text-brand">✅</span>
              <p>
                <RichText text={item} />
              </p>
            </div>
          ))}
        </div>

      </main>
      </div>

      <div className="bg-tint">
      <main className="mx-auto w-full max-w-5xl px-5 py-8">
        <h2 className="mb-1 text-center text-lg font-bold text-ink">How does it work?</h2>
        <p className="mb-4 text-center text-sm text-muted">Just place the order — we’ll take care of the rest!</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.title} className="flex items-start gap-3 text-left">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <p className="mb-1 text-sm font-bold text-ink">
                  <span className="mr-1">{step.icon}</span>
                  {step.title.toUpperCase()}
                </p>
                <p className="text-sm text-muted">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      </div>

      <div className="bg-white">
      <main className="mx-auto w-full max-w-5xl px-5 py-8">
        <h2 className="mb-4 text-center text-lg font-bold text-ink">
          Join thousands of satisfied Wellora users!
        </h2>
        <div className="mb-2 grid grid-cols-1 gap-4 md:grid-cols-3">
          {RESULTS_TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-xl border border-black/5 bg-white p-4 text-left shadow-sm">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-semibold text-ink">
                  {t.name} <span className="font-normal text-muted">{t.result}</span>
                </span>
                <span aria-hidden>⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-sm text-muted">{t.quote}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted">For our users’ privacy, names have been changed.</p>
      </main>
      </div>

      <div className="bg-slate-800 py-10 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h3 className="mb-3 text-lg font-bold">100% satisfaction guarantee</h3>
          <p className="text-slate-200">
            If you’re not happy with your results in the first month of using Wellora, we’ll refund 100% of
            what you paid — no questions asked.
          </p>
        </div>
      </div>

      <main className="mx-auto w-full max-w-5xl px-5 py-8">
        <h2 className="mb-4 mt-4 text-center text-xl font-bold text-ink">Choose your plan</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className="relative flex flex-col rounded-2xl p-5 text-ink shadow-sm"
              style={{ backgroundColor: plan.bgColor }}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-1/2 w-fit -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                  RECOMMENDED
                </span>
              )}
              <h3 className="text-center text-lg font-bold text-ink">{plan.name}</h3>
              <p className="mb-2 text-center text-2xl">
                <span className="text-muted-light line-through">€{plan.originalPrice}</span>{' '}
                <span className="font-bold">€{plan.price}</span>
              </p>
              <p className="mb-2 text-center text-sm font-bold text-warning">
                Offer valid until: {PROMO_END_DATE}
              </p>
              <p className="mb-2 text-sm">{plan.description}</p>
              <p className="mb-2 text-sm">
                <strong>{plan.recipeCount} tasty recipes</strong>, each with ingredient weights calculated to
                fit your needs
              </p>
              {plan.features.map((f) => (
                <p key={f} className="mb-4 text-sm font-bold">
                  {f}
                </p>
              ))}
              <button
                onClick={() => navigate(`/checkout?plan=${plan.id}`)}
                className="mt-auto w-full rounded-xl bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark"
              >
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </main>

      <div className="bg-tint">
      <main className="mx-auto w-full max-w-5xl px-5 py-8">
        <h2 className="mb-4 text-center text-xl font-bold text-ink">Frequently asked questions</h2>
        <Faq />
      </main>
      </div>

      <Footer />
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="mb-4 h-fit rounded-xl bg-white p-4 text-left shadow-sm">{children}</div>;
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-3 shadow-sm">
      <p className="text-lg font-bold text-brand">{value}</p>
      <p className="text-xs text-muted-light">{label}</p>
    </div>
  );
}
