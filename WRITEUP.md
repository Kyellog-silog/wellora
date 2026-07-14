# Write-up

## What this is

A 1:1 rebuild of the reference funnel's flow, mechanics, and visual design under an
original brand, **Wellora** — a 46-step quiz (goal → lifestyle/health/diet questions →
body metrics) that flows into a results page (BMI, metabolic age, and lifestyle-score
visuals computed from the user's own answers, pricing tiers) and then a checkout page
with a Stripe-ready payment stub.

Live build: `npm run build && npm run preview` (see README for the full command list).
Source is this repository; `research/` (discovery notes/screenshots, git-ignored) is
excluded from the deliverable — see "decisions" below for why.

## What I did

1. **Discovery, not scraping-for-reuse.** Drove the real funnel end-to-end with a
   headless browser (desktop + mobile viewports) to map its exact structure: step
   count and order, step types (single-select, multi-select, an "agree/disagree" card,
   numeric inputs, a fake "analyzing your answers" loader with real timing, results
   page, pricing tiers, checkout form), and — once the actual results-page HTML source
   was supplied directly — its precise markup, CSS values (gradients, breakpoints,
   colors), and features I'd initially missed (an exit-intent discount wheel, the FAQ
   accordion, the full-width background banding). None of the source's actual copy,
   photos, or brand assets were carried over.
2. **Built an original brand** — name, palette, wordmark, footer, fictional
   testimonials, all hand-drawn SVG iconography/illustrations (no stock photos, no
   assets from the reference site).
3. **Rewrote every question from scratch** in English, preserving each step's intent
   (e.g. "how much water do you drink") but not its wording.
4. **Rebuilt the UI to match the source's layout and CSS, not just its color scheme**
   — responsive grid breakpoints matching the source's own (`sm`/`md`/`lg`), the exact
   5-stop BMI gauge gradient, the two-bar metabolic-age comparison, the semicircle
   lifestyle-score gauge, the tear-off calendar illustration with a handwritten-font
   annotation, the alternating full-width white/tint background bands on the results
   page, and the exit-intent spin-wheel modal.
5. **Data-driven quiz engine** — the entire 46-step flow is one ordered array in
   `src/data/quizSteps.ts`; adding/reordering/editing questions never touches
   component code. Step components dispatch on a `kind` field and share a small set of
   layout primitives (icon-row, 2-column grid, mixed grid+list, compact vs. large list)
   that mirror the corresponding layouts in the reference site.
6. **Wired a Stripe-ready checkout**, not a working payment — `src/lib/checkout.ts` has
   exactly one function to replace with a real Stripe Checkout Session call. Submitting
   the order form resolves to a clearly-labeled demo confirmation page rather than
   hitting a nonexistent endpoint, so the full click-through never dead-ends and never
   throws a console/network error. Full detail and a dedicated accessibility pass on
   this exact page are in `FRONTEND_REVIEW.md`.
7. **Dynamic, per-user results visuals.** BMI, metabolic age, lifestyle score, calorie
   target, and water target are all computed in `src/lib/results.ts` from the
   answers the visitor actually gave in the quiz (age/height/weight/activity/etc.),
   not fixed placeholder numbers — matching the reference funnel's personalization,
   not just its layout.

## Decisions I made (and why)

- **Structure, mechanics, and CSS 1:1; content and imagery original.** The brief asks
  for zero trace of the original brand — the source funnel is a real, currently
  running commercial site, and its actual copy and photos (including real customer
  before/after photos) aren't mine to redistribute under a new name regardless of
  rebranding. I matched the flow, step order, question types, exact layout, and exact
  CSS values, while writing every word, drawing every icon/illustration, and inventing
  every testimonial myself.
- **`research/` is git-ignored.** It holds internal discovery notes (raw HTML, an
  actual downloaded copy of the reference results page used as a fidelity reference,
  screenshots, and the QA script) — kept out of the delivered repo to keep "reference
  material for understanding structure" clearly separate from "shipped code."
- **Linear flow, no conditional branching.** The source funnel's structure showed a
  single answer path regardless of prior answers — no question was ever skipped based
  on an earlier one — so the engine doesn't implement branching logic, keeping ~46
  step configs instead of a decision tree that wasn't actually there to replicate.
- **The checkout stub resolves locally instead of calling a real endpoint.** An early
  version called `fetch('/api/create-checkout-session')`, which — since no backend
  exists — produced a genuine 404 on every submit. That's a real console/network error,
  which conflicts directly with the "zero console errors" bar. I chose to have the stub
  resolve straight to the demo confirmation page instead of literally simulating the
  network call, since a clean click-through matters more here than a stub that fails
  in the same way a missing backend would.
- **RECOMMENDED badge on the highest-priced tier, not the middle one.** This looked
  like a mistake at first glance, but it matches the reference funnel's own choice
  (its priciest tier carries the same badge) — kept it rather than "fixing" it to the
  more common middle-tier pattern.

## What I noticed while building (accessibility/code-quality pass)

Documented in full, with rationale, in `FRONTEND_REVIEW.md`. Short version: found and
fixed six real gaps in the checkout page and quiz option buttons (label/input
association, missing `<form>`/Enter-to-submit, color-only error states, missing
autocomplete, and decorative icons/checkboxes being exposed to screen readers without
being hidden) — verified with a typecheck, a full rebuild, and a full 46-step +
checkout click-through (`research/verify.js`) showing zero console errors before and
after. Also noted three things I deliberately left as-is (a ~400-line results page,
a single JS bundle with no route splitting, no automated test suite) with the reasoning
for why they're not worth changing at this scope.

## What I'd improve with more time / a real backend

- Wire the actual Stripe integration (the one documented hook point in
  `src/lib/checkout.ts`).
- Server-side lead capture + email delivery of the generated plan (currently the funnel
  captures name/email in the UI but there's no backend to send anything).
- A/B variant support if this brand ever wants to split-test copy the way the source
  funnel's `utm_ab` parameter suggested it does.
- Real analytics/pixel wiring (Meta/TikTok/GA) — currently none is wired, since that's
  inherently tied to whichever ad accounts this ends up running under.
- A small component-test suite once the step config is being edited by more than one
  person without each edit getting a manual click-through.
