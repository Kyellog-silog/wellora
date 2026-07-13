# Write-up

## What this is

A 1:1 rebuild of the reference funnel's flow and mechanics under an original brand,
**Wellora** — a 46-step quiz (gender → goals → lifestyle/health questions → body
metrics) that flows into a results/BMI page with pricing tiers, then a checkout page
with a Stripe-ready payment stub.

## What I did

1. **Discovery, not scraping-for-reuse.** Drove the real funnel end-to-end with a
   headless browser to map its exact structure — step count, step types (single-select,
   multi-select, 5-point rating scale, numeric inputs, the fake "analyzing your
   answers" loader, results page, pricing tiers, checkout form) — without lifting its
   actual copy, photos, or brand assets. Those notes live in `research/` and are
   deliberately excluded from this repo (see "decisions" below).
2. **Built an original brand** — name, palette, wordmark, footer company info, fictional
   testimonials — distinct from the source site's.
3. **Rewrote every question from scratch** in English, preserving each step's intent
   (e.g. "how much water do you drink" is still there) but not its wording.
4. **Rebuilt the UI to match the source's layout, not just its color scheme** — centered
   text throughout, the 2-column image-card grid on the first screen, the 5-point
   thumbs-down-to-thumbs-up rating scale for the "does this sound like you?" screens
   (I initially simplified this to a yes/no toggle, then found the exact rating-scale
   markup in the source and rebuilt it to match once layout fidelity was flagged as a
   priority, not just re-branding).
5. **Data-driven quiz engine** — the entire 46-step flow is one ordered array in
   `src/data/quizSteps.ts`; adding/reordering/editing questions never touches component
   code.
6. **Wired a Stripe-ready checkout**, not a working payment — `src/lib/checkout.ts` has
   exactly one function to replace with a real Stripe Checkout Session call. Until then,
   submitting the order form resolves to a clearly-labeled demo confirmation page rather
   than erroring, so the full click-through never dead-ends.

## Decisions I made (and why)

- **Structure and mechanics 1:1, content and assets original.** The brief says "no trace
  of the original brand," but the source funnel is a real, currently-running commercial
  site — its actual copy and photos (including real customer before/after photos) aren't
  mine to redistribute under a new name regardless of rebranding. I treated "1:1" as
  matching the flow, step count, question types, and UI layout exactly, while writing
  every word and choosing every color myself. Happy to go more literal if that's actually
  what's wanted — it's a quick swap of the content file, not the engine.
- **`research/` is git-ignored.** It holds the internal notes from the discovery pass
  (raw HTML dumps, screenshots) that I explicitly did not want ending up in a delivered
  product repo, to keep the boundary between "reference material for understanding
  structure" and "shipped code" unambiguous.
- **Linear flow, no conditional branching.** The source funnel's DOM showed a single
  answer path regardless of prior answers (no question was ever skipped based on an
  earlier answer) — so the engine doesn't implement branching logic, keeping ~46 step
  configs instead of a decision tree that wasn't actually there to replicate.

## What I'd improve with more time / real backend

- Wire the actual Stripe integration (the one documented hook point).
- Server-side lead capture + email delivery of the generated plan (currently the funnel
  captures name/email in the UI but there's no backend to send anything).
- A/B variant support if this brand ever wants to split-test copy the way the source
  funnel's `utm_ab` parameter suggested it does.
- Real analytics/pixel wiring (Meta/TikTok/GA) — currently none is wired, since that's
  inherently tied to whichever ad accounts this ends up running under.
