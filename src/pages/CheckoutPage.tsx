import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { getPlan } from '../data/plans';
import { createCheckoutSession } from '../lib/checkout';
import { useQuizStore } from '../state/quizStore';
import { usePromoStore } from '../state/promoStore';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function CheckoutPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const plan = getPlan(params.get('plan'));
  const storedName = useQuizStore((s) => (s.answers.name as string) || '');
  const storedEmail = useQuizStore((s) => (s.answers.email as string) || '');
  const promo = usePromoStore((s) => s.promo);
  const promoPct = promo && promo.expiresAt > Date.now() ? promo.pct : 0;

  const [firstName, setFirstName] = useState(storedName.split(' ')[0] ?? '');
  const [lastName, setLastName] = useState(storedName.split(' ').slice(1).join(' '));
  const [email, setEmail] = useState(storedEmail);
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const valid = firstName.trim() && lastName.trim() && EMAIL_RE.test(email);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setSubmitting(true);
    const { redirectUrl } = await createCheckoutSession({
      planId: plan.id,
      customer: { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() },
      promoPct,
    });
    navigate(redirectUrl);
  }

  const discountPct = Math.round((1 - plan.price / plan.originalPrice) * 100);
  const promoAmount = Math.round(plan.price * (promoPct / 100) * 100) / 100;
  const total = Math.round((plan.price - promoAmount) * 100) / 100;

  return (
    <div className="min-h-screen bg-tint">
      <Header />
      <main className="mx-auto w-full max-w-2xl px-5 py-8">
        <SectionCard title="Order summary">
          <div className="flex items-start justify-between border-b border-brand/10 pb-3">
            <div>
              <p className="font-semibold text-ink">{plan.name}</p>
              <p className="text-sm text-muted">{plan.description}</p>
              <p className="text-xs text-muted-light">Auto-renews monthly</p>
            </div>
            <p className="font-semibold text-ink">€{plan.originalPrice}</p>
          </div>
          <div className="flex justify-between py-2 text-sm">
            <span className="text-muted">Discount -{discountPct}%</span>
            <span className="font-medium text-accent">-€{plan.originalPrice - plan.price}</span>
          </div>
          {promoPct > 0 && (
            <div className="flex justify-between py-1 text-sm">
              <span className="text-muted">Spin the Wheel bonus -{promoPct}%</span>
              <span className="font-medium text-accent">-€{promoAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-brand/10 pt-2">
            <span className="font-bold text-ink">TOTAL</span>
            <span className="font-bold text-brand">€{total.toFixed(2)}</span>
          </div>
        </SectionCard>

        <SectionCard title="Your details">
          <form className="flex flex-col gap-3 text-left" onSubmit={handleSubmit} noValidate>
            <Field
              id="checkout-first-name"
              label="First name"
              value={firstName}
              onChange={setFirstName}
              autoComplete="given-name"
              error={touched && !firstName.trim() ? 'Please enter your first name.' : undefined}
            />
            <Field
              id="checkout-last-name"
              label="Last name"
              value={lastName}
              onChange={setLastName}
              autoComplete="family-name"
              error={touched && !lastName.trim() ? 'Please enter your last name.' : undefined}
            />
            <Field
              id="checkout-email"
              label="Email address"
              value={email}
              onChange={setEmail}
              type="email"
              autoComplete="email"
              error={touched && !EMAIL_RE.test(email) ? 'Please enter a valid email address.' : undefined}
            />
            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full rounded-xl bg-brand px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60"
            >
              {submitting ? 'Processing…' : 'Complete order'}
            </button>
          </form>
        </SectionCard>

        <SectionCard>
          <p className="mb-2 text-sm font-semibold text-ink">
            Electronic delivery — you’ll receive a PDF eBook at the email address provided
          </p>
          <p className="mb-2 text-sm text-muted">
            Since every plan is personalized, you’ll receive your eBook within 2-3 business days of
            payment and completing the quiz.
          </p>
          <p className="mb-2 text-sm text-muted">
            Each month, your subscription renews automatically and you’ll receive a new PDF plan for
            the following month at the email address provided.
          </p>
          <p className="text-sm text-muted">
            You can cancel anytime, at least 1 business day before your next renewal.
          </p>
        </SectionCard>
      </main>
      <Footer />
    </div>
  );
}

function SectionCard({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 overflow-hidden rounded-xl bg-white shadow-sm">
      {title && <div className="bg-brand px-4 py-2.5 font-semibold text-white">{title}</div>}
      <div className="p-4">{children}</div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = 'text',
  autoComplete,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  error?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink/80">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-ink outline-none focus:border-brand ${
          error ? 'border-accent' : 'border-brand/30'
        }`}
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
