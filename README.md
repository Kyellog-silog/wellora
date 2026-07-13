# Wellora

Personalized diet & fitness quiz funnel. Vite + React + TypeScript + Tailwind CSS v4.

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

## Structure

- `src/data/quizSteps.ts` — the entire quiz, as an ordered array of step configs
  (heading, options, field name). Add/reorder/edit questions here.
- `src/components/steps/` — one renderer per step type (choice, multiChoice, agree
  rating-scale, info, testimonials, numbers, text input, loading, lead capture).
- `src/state/quizStore.ts` — Zustand store for quiz answers + current step, persisted
  to `localStorage` so a refresh doesn't lose progress.
- `src/pages/` — `QuizPage` (the funnel itself, one route), `ResultsPage` (BMI/analysis
  + pricing tiers), `CheckoutPage` (order summary + customer form), `OrderConfirmedPage`.
- `src/lib/checkout.ts` — the **one** integration point for Stripe. See the comment in
  that file for exactly what to change to go live.
- `src/lib/results.ts` — BMI / calorie / water / metabolic-age calculations shown on
  the results page.
- `src/data/plans.ts` — the three pricing tiers.

## Going live with Stripe

Everything is built and wired except real payment processing. In `src/lib/checkout.ts`,
`createCheckoutSession()` is the single function to replace:

1. Stand up a small server endpoint (Vercel/Netlify function, or any backend) that creates
   a Stripe Checkout Session using your secret key and the Price ID for the given `planId`.
2. Have `createCheckoutSession()` call that endpoint and return the resulting Stripe
   Checkout URL instead of the current demo `/order-confirmed` fallback.
3. Redirect the browser to that URL (`window.location.href = url`).

No other file needs to change.
