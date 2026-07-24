/**
 * Check whether a Paddle subscription grants paid access.
 *
 * Rules:
 * - "active" AND "trialing" grant access
 * - "past_due" grants access (don't cut off users for failed payments immediately)
 * - "paused" grants access (user already paid for the period)
 * - "canceled" does NOT grant access
 * - A scheduled_change to cancel/pause does NOT revoke access — only current status matters
 */

const GRANTING_STATUSES = ["active", "trialing", "past_due", "paused"];

export function hasPaidAccess(status: string): boolean {
  return GRANTING_STATUSES.includes(status);
}

/**
 * Get the app-level plan tier from a Paddle price ID.
 */
export function priceIdToPlanTier(priceId: string): string {
  if (priceId === process.env.PADDLE_MONTHLY_PRICE_ID) return "monthly";
  if (priceId === process.env.PADDLE_YEARLY_PRICE_ID) return "yearly";
  return "monthly";
}

/**
 * Get the product name from a Paddle product ID.
 */
export function productIdToName(productId: string): string {
  // Product names are derived from your Paddle catalog
  return productId.includes("pro_01ky9kptgwz7") ? "Monthly" : "Yearly";
}
