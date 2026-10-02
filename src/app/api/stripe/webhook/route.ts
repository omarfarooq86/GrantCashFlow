import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe, stripePriceIdToPlanTier } from "@/lib/stripe";
import { prisma } from "@/lib/db";

/**
 * Stripe webhook — the only thing that grants paid access.
 *
 * Compared to the Paddle webhook this replaces, attribution is much simpler.
 * Stripe checkout sessions are created by our own server (see
 * /api/stripe/checkout), which stamps `client_reference_id` and the
 * subscription metadata itself. So the organization a payment belongs to comes
 * from data we wrote, never from client-supplied input, and we can look it up
 * directly instead of validating a claim.
 *
 * Deliberately not handled: `invoice.payment_failed` / `invoice.paid`.
 * `customer.subscription.updated` fires for the same state transitions
 * (including active -> past_due on a failed payment, and period changes on
 * renewal), and in this Stripe API version the invoice's subscription link
 * moved to `invoice.parent.subscription_details`, which is more surface area
 * than the events are worth.
 */

/**
 * Stripe reports the billing period on the subscription *items*, not on the
 * subscription itself (`Subscription.current_period_end` no longer exists in
 * this API version). A subscription can hold several items, so take the
 * furthest-out one.
 *
 * Event destination payloads are shaped by the API version configured on the
 * destination, which an operator picks in the dashboard and may not match the
 * version this app pins. Older versions put the period on the subscription, so
 * tolerate both shapes rather than silently reading `null`.
 */
function periodEndFrom(subscription: Stripe.Subscription): Date | null {
  const ends = (subscription.items?.data ?? [])
    .map((item) => item.current_period_end)
    .filter((end): end is number => typeof end === "number");

  const topLevel = (subscription as unknown as { current_period_end?: number })
    .current_period_end;
  if (typeof topLevel === "number") ends.push(topLevel);

  if (ends.length === 0) return null;
  return new Date(Math.max(...ends) * 1000);
}

/**
 * Collapse Stripe's subscription statuses onto the set this app understands.
 * Anything that isn't a live or recoverable subscription becomes "canceled".
 */
function mapStatus(status: Stripe.Subscription.Status): string {
  switch (status) {
    case "active":
    case "trialing":
    case "past_due":
    case "paused":
      return status;
    default:
      // unpaid, incomplete, incomplete_expired, canceled
      return "canceled";
  }
}

function idOf(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

/**
 * Which organization does this subscription belong to?
 *
 * An established link in our own database wins. Otherwise we fall back to the
 * metadata our server attached at checkout time, confirming the org actually
 * exists before we write to it.
 */
async function resolveOrganizationId(
  subscriptionId: string | null,
  metadata: Stripe.Metadata | null | undefined
): Promise<string | null> {
  if (subscriptionId) {
    const link = await prisma.subscription.findUnique({
      where: { stripeSubscriptionId: subscriptionId },
      select: { organizationId: true },
    });
    if (link) return link.organizationId;
  }

  const orgId = metadata?.organizationId;
  if (typeof orgId === "string" && orgId) {
    const org = await prisma.subscription.findUnique({
      where: { organizationId: orgId },
      select: { organizationId: true },
    });
    if (org) return org.organizationId;
  }

  return null;
}

/** First payment confirmed: attach the customer/subscription and go active. */
async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  // Server-set at session creation, so this is trustworthy.
  const orgId = session.client_reference_id;
  if (!orgId) {
    console.warn(`⚠️ Stripe: session ${session.id} has no client_reference_id`);
    return;
  }

  const existing = await prisma.subscription.findUnique({
    where: { organizationId: orgId },
    select: { organizationId: true },
  });
  if (!existing) {
    console.warn(`⚠️ Stripe: session ${session.id} references unknown org ${orgId}`);
    return;
  }

  const subscriptionId = idOf(session.subscription);
  const customerId = idOf(session.customer);

  // Retrieve the subscription to learn which price was bought and when the
  // first period ends.
  let planTier: string | null = null;
  let periodEnd: Date | null = null;
  if (subscriptionId) {
    const subscription = await getStripe().subscriptions.retrieve(subscriptionId);
    planTier = stripePriceIdToPlanTier(subscription.items?.data?.[0]?.price?.id);
    periodEnd = periodEndFrom(subscription);
  }

  await prisma.subscription.update({
    where: { organizationId: orgId },
    data: {
      ...(customerId ? { stripeCustomerId: customerId } : {}),
      ...(subscriptionId ? { stripeSubscriptionId: subscriptionId } : {}),
      // If the price isn't one we recognise, leave the tier alone rather than
      // guessing — the customer.subscription.* events will correct it.
      ...(planTier ? { planTier } : {}),
      status: "active",
      trialEndsAt: null,
      currentPeriodEnd: periodEnd,
    },
  });

  console.log(`✅ Stripe: org ${orgId} subscribed (${planTier ?? "unknown price"})`);
}

/** subscription.created / .updated / .deleted — keep our row in sync. */
async function syncSubscription(subscription: Stripe.Subscription) {
  const orgId = await resolveOrganizationId(subscription.id, subscription.metadata);
  if (!orgId) {
    console.warn(`⚠️ Stripe: no org for subscription ${subscription.id} — unattributable`);
    return;
  }

  const isCanceled = subscription.status === "canceled";
  const priceId = subscription.items?.data?.[0]?.price?.id;
  // A canceled subscription drops back to the free tier, which is what takes
  // the usage allowance from 100 back down to 10.
  const planTier = isCanceled ? "free" : stripePriceIdToPlanTier(priceId);
  const customerId = idOf(subscription.customer);

  await prisma.subscription.update({
    where: { organizationId: orgId },
    data: {
      stripeSubscriptionId: subscription.id,
      ...(customerId ? { stripeCustomerId: customerId } : {}),
      ...(planTier ? { planTier } : {}),
      status: mapStatus(subscription.status),
      currentPeriodEnd: periodEndFrom(subscription),
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
    },
  });
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error("Stripe webhook: STRIPE_WEBHOOK_SECRET is not set");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  // Must be the raw body — parsing it first would consume the stream and the
  // signature check would fail.
  const rawBody = await request.text();
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(rawBody, signature, secret);
  } catch (error) {
    console.error("Stripe webhook signature verification failed:", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Durable idempotency: Stripe retries until it gets a 2xx, and these routes
  // run on serverless instances that get recycled, so dedupe has to live in
  // the database rather than in memory.
  try {
    await prisma.stripeEvent.create({ data: { id: event.id, type: event.type } });
  } catch (error) {
    if ((error as { code?: string })?.code === "P2002") {
      // Already handled on a previous delivery.
      return NextResponse.json({ received: true, duplicate: true });
    }
    console.error("Stripe webhook: could not record event:", error);
    return NextResponse.json({ error: "Storage failure" }, { status: 500 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
        break;
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted":
        await syncSubscription(event.data.object as Stripe.Subscription);
        break;
      default:
        console.log(`ℹ️ Stripe: ignored ${event.type}`);
    }
    return NextResponse.json({ received: true });
  } catch (error) {
    // Release the idempotency record so Stripe's retry can actually reprocess
    // this event instead of being dismissed as a duplicate.
    await prisma.stripeEvent.delete({ where: { id: event.id } }).catch(() => {});
    console.error(`Stripe webhook handler failed for ${event.type}:`, error);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }
}
