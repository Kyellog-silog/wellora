export interface CheckoutCustomer {
  firstName: string;
  lastName: string;
  email: string;
}

export interface CheckoutSessionInput {
  planId: string;
  customer: CheckoutCustomer;
  /**
   * Extra % off from the exit-intent spin wheel (0 if none is active/expired —
   * see src/state/promoStore.ts). CheckoutPage already reflects this in the
   * on-page total as a separate "Spin the Wheel bonus" line, but that's
   * client-side only. THE SERVER-SIDE STRIPE CALL MUST APPLY IT TOO, or the
   * amount actually charged won't match the discount the customer was shown
   * and agreed to — either:
   *   - create/reuse a Stripe Coupon for `promoPct`% and pass it via the
   *     Checkout Session's `discounts` param, or
   *   - compute the discounted `unit_amount` yourself and pass it through
   *     `price_data` instead of a static Price ID.
   * Don't silently drop this field when wiring the real endpoint.
   */
  promoPct: number;
}

/**
 * The ONE integration point for Stripe.
 *
 * To go live:
 * 1. Create a Stripe Checkout Session server-side (e.g. a `/api/create-checkout-session`
 *    serverless function) using the real secret key and the Price ID for `planId`,
 *    applying `promoPct` per the note on that field above.
 * 2. Replace the body of this function with a `fetch('/api/create-checkout-session', ...)`
 *    call, then `window.location.href = session.url` to redirect to Stripe Checkout.
 *
 * No backend exists yet, so this deliberately avoids calling a real endpoint (that would
 * just be a 404 network error on every submit) and instead resolves straight to a demo
 * confirmation page, keeping the click-through path clean until the real call is dropped in.
 */
export async function createCheckoutSession(
  input: CheckoutSessionInput
): Promise<{ redirectUrl: string }> {
  void input; // will be sent to the real endpoint once it exists
  await new Promise((resolve) => setTimeout(resolve, 600)); // mimics network latency
  return { redirectUrl: '/order-confirmed' };
}
