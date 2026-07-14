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
   throws a console/network error.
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

## What I noticed while building (a self-review pass)

Went through the frontend a second time specifically looking for things a careful
reviewer would catch before I shipped, not just "does it look right." Found and fixed:

- **Checkout form**: inputs had no `<label htmlFor>`/`id` pairing, no real `<form>`
  (so pressing Enter did nothing), color-only error states with no visible text, and
  no `autoComplete` hints. All fixed — labels are properly associated, Enter submits,
  invalid fields show real error text wired via `aria-invalid`/`aria-describedby`, and
  fields autofill.
- **Decorative icons/checkboxes** (quiz option icons, the results-page benefit icons,
  the multi-select checkbox glyph) were exposed to screen readers with no label,
  sometimes doubled up against a button that already announces the same state. Hidden
  from the accessibility tree; the multi-select buttons now expose selected/unselected
  via `aria-pressed` instead.
- **`quizStore`'s persisted step index wasn't bounds-checked** against the current quiz
  length — harmless today, but a one-line clamp now prevents a returning visitor's
  saved progress from pointing past the end of the array if the step count ever
  changes between deploys. Also removed an unused `goToIndex` method that nothing
  called.
- **The metabolic-age comparison card** only rendered the *filled* portion of each bar
  with no visible track behind it, so a mid-range value (e.g. 38/80) just looked like
  unexplained blank space above two numbers rather than an obviously-proportional bar
  chart. Added a visible track so the fill amount reads correctly at a glance.

Deliberately left as-is: a ~400-line results page (splitting it would move complexity
around, not reduce it, for a page that's rendered once and never reused), a single JS
bundle with no route-based code splitting (total build is ~254 KB / 81 KB gzipped —
small enough that per-route lazy-loading would add latency for no real payload win),
and no automated test suite (a Playwright-driven full click-through catches the same
class of regressions, faster, for a single-contributor 48-hour project).

Also flagging rather than silently fixing: a Lighthouse mobile audit shows
Performance 95 / Best Practices 100 / SEO 100 / Accessibility 92, with the one
accessibility point loss being a real, known contrast shortfall — the brand green
(`#28a745`) on white at 20px normal weight measures 3.13:1 against a 4.5:1 requirement.
That's the same green chosen to exactly match the reference funnel's own accent color;
changing it would fix the audit but break the color-fidelity this whole rebuild was
scoped around. Noting it rather than deciding unilaterally which one wins.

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
