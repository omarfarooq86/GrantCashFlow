import Stripe from "stripe";

let client: Stripe | null = null;

/**
 * Lazily construct the Stripe client.
 *
 * Deliberately NOT a module-scope `new Stripe(...)`. Next.js evaluates route
 * modules while collecting page data during `next build`, and runtime secrets
 * like STRIPE_SECRET_KEY are not present at build time — constructing eagerly
 * failed the whole build with "Neither apiKey nor config.authenticator
 * provided". Building should not require runtime credentials; constructing on
 * first use makes that failure happen at request time, where it belongs and
 * where it is recoverable.
 */
export function getStripe(): Stripe {
  if (!client) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not set");
    }
    client = new Stripe(key, {
      apiVersion: "2026-07-29.dahlia",
      typescript: true,
    });
  }
  return client;
}

/**
 * Whether we're pointed at Stripe test mode.
 *
 * Derived from the key itself rather than a separate env var, so the mode can
 * never disagree with the credentials being used. Going live is a pure key
 * swap: replace sk_test_... with sk_live_... and this flips automatically.
 */
export function isStripeTestMode(): boolean {
  return (process.env.STRIPE_SECRET_KEY ?? "").startsWith("sk_test_");
}

export type PlanTier = "monthly" | "yearly";

/**
 * Map a Stripe price ID back to our plan tier. Price IDs are read server-side
 * only — the client never needs them now that checkout sessions are created
 * on the server.
 */
export function stripePriceIdToPlanTier(priceId?: string | null): PlanTier | null {
  if (!priceId) return null;
  if (priceId === process.env.STRIPE_MONTHLY_PRICE_ID) return "monthly";
  if (priceId === process.env.STRIPE_YEARLY_PRICE_ID) return "yearly";
  return null;
}

/**
 * Resolve the configured Stripe price ID for a tier, or null when unset.
 * Returning null lets callers fail closed with a clear error instead of
 * sending an empty price to Stripe.
 */
export function planTierToPriceId(tier: PlanTier): string | null {
  const priceId =
    tier === "monthly"
      ? process.env.STRIPE_MONTHLY_PRICE_ID
      : process.env.STRIPE_YEARLY_PRICE_ID;
  return priceId || null;
}

/**
 * Subscription statuses that grant paid access.
 *
 * "past_due" keeps access so a single failed payment doesn't lock a paying
 * customer out mid-period; "paused" keeps access because the period is
 * already paid for.
 */
const GRANTING_STATUSES = ["active", "trialing", "past_due", "paused"];

export function hasPaidAccess(status: string): boolean {
  return GRANTING_STATUSES.includes(status);
}
