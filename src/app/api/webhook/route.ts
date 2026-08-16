import { NextResponse } from "next/server";
import { paddle } from "@/lib/paddle-server";
import { prisma } from "@/lib/db";

// Shape of the webhook payload we care about. The Paddle SDK unmarshals each
// event into a typed entity; we only read the fields below.
interface BillingEventData {
  id?: string;
  email?: string;
  status?: string;
  customerId?: string;
  customData?: Record<string, unknown> | null;
  currentBillingPeriod?: { endsAt?: string | null } | null;
  scheduledChange?: { action?: string | null; effectiveAt?: string | null } | null;
  items?: Array<{ price?: { id?: string; productId?: string } | null } | null> | null;
}

// In-process dedupe for retried webhooks. The upserts below are naturally
// idempotent too, so this is defense-in-depth rather than the only guard.
const recentEvents = new Set<string>();

// Map a Paddle price ID back to the plan tier. The same IDs the checkout page
// uses are read server-side here (NEXT_PUBLIC_ env vars are available to the
// server as well as the client).
function planFromPriceId(priceId?: string | null): "monthly" | "yearly" | null {
  const monthly = process.env.NEXT_PUBLIC_PADDLE_MONTHLY_PRICE_ID;
  const yearly = process.env.NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID;
  if (priceId && priceId === monthly) return "monthly";
  if (priceId && priceId === yearly) return "yearly";
  return null;
}

// The checkout page passes our org ID to Paddle as `customData`, and Paddle
// echoes it back on the subscription/transaction. That's what links a Paddle
// customer/subscription to a GrantCashFlow organization.
function organizationIdFromCustomData(
  customData: BillingEventData["customData"]
): string | null {
  if (!customData) return null;
  const id = customData.organizationId ?? customData.organization_id;
  return typeof id === "string" ? id : null;
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("paddle-signature") || "";

  if (!process.env.PADDLE_NOTIFICATION_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  let event;
  try {
    event = await paddle.webhooks.unmarshal(
      rawBody,
      process.env.PADDLE_NOTIFICATION_WEBHOOK_SECRET,
      signature
    );
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err?.message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const eventType = event.eventType;

  // Idempotency: Paddle retries webhooks on failure. Skip anything already seen.
  if (event.eventId) {
    if (recentEvents.has(event.eventId)) {
      return NextResponse.json({ received: true, duplicate: true });
    }
    recentEvents.add(event.eventId);
  }

  const data = event.data as BillingEventData;

  try {
    if (eventType.startsWith("customer.")) {
      await upsertCustomer(data);
    } else if (eventType.startsWith("subscription.")) {
      // created, updated, activated, trialing, paused, resumed, canceled, expired…
      await syncSubscription(data);
    } else if (eventType === "transaction.completed") {
      await handleTransactionCompleted(data);
    } else {
      console.log(`ℹ️ Ignored: ${eventType}`);
    }
    console.log(`✅ Webhook handled: ${eventType}`);
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook handler error:", error);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }
}

// customer.created / customer.updated — keep a mirror of Paddle's customers.
async function upsertCustomer(data: BillingEventData) {
  if (!data.id || !data.email) return;
  await prisma.customer.upsert({
    where: { id: data.id },
    create: { id: data.id, email: data.email },
    update: { email: data.email },
  });
}

// subscription.* — mirror the Paddle subscription AND update the org's
// app-facing Subscription row (the one usage limits and the dashboard read).
async function syncSubscription(data: BillingEventData) {
  if (!data.id) return;

  const priceId = data.items?.[0]?.price?.id ?? undefined;
  const productId = data.items?.[0]?.price?.productId ?? undefined;

  // 1. Mirror Paddle's record of the subscription.
  await prisma.paddleSubscription.upsert({
    where: { id: data.id },
    create: {
      id: data.id,
      customerId: data.customerId ?? "",
      status: data.status ?? "active",
      priceId: priceId ?? "",
      productId: productId ?? "",
      scheduledChangeAction: data.scheduledChange?.action ?? null,
      scheduledChangeAt: data.scheduledChange?.effectiveAt
        ? new Date(data.scheduledChange.effectiveAt)
        : null,
    },
    update: {
      customerId: data.customerId ?? undefined,
      status: data.status ?? undefined,
      priceId: priceId ?? undefined,
      productId: productId ?? undefined,
      scheduledChangeAction: data.scheduledChange?.action ?? null,
      scheduledChangeAt: data.scheduledChange?.effectiveAt
        ? new Date(data.scheduledChange.effectiveAt)
        : null,
    },
  });

  // 2. Find the org this subscription belongs to — from custom_data, or by
  //    looking up the Subscription row we already linked to this Paddle sub.
  let orgId = organizationIdFromCustomData(data.customData);
  if (!orgId) {
    const link = await prisma.subscription.findUnique({
      where: { paddleSubscriptionId: data.id },
      select: { organizationId: true },
    });
    orgId = link?.organizationId ?? null;
  }
  if (!orgId) {
    // Can't attribute the subscription yet — the checkout page sets customData,
    // so this only happens for older subscriptions created before that shipped.
    console.warn(`⚠️ No org for Paddle subscription ${data.id} — custom_data missing`);
    return;
  }

  // 3. Update the app-facing Subscription row.
  const planTier = planFromPriceId(priceId);
  const isActive = data.status === "active" || data.status === "trialing";
  const periodEnd = data.currentBillingPeriod?.endsAt
    ? new Date(data.currentBillingPeriod.endsAt)
    : null;

  await prisma.subscription.upsert({
    where: { organizationId: orgId },
    create: {
      organizationId: orgId,
      paddleCustomerId: data.customerId ?? null,
      paddleSubscriptionId: data.id,
      planTier: planTier ?? "monthly",
      status: isActive ? "active" : "canceled",
      currentPeriodEnd: periodEnd,
      cancelAtPeriodEnd: data.scheduledChange?.action === "cancel",
    },
    update: {
      paddleCustomerId: data.customerId ?? undefined,
      paddleSubscriptionId: data.id,
      planTier: planTier ?? undefined, // keep existing tier if price is unknown
      status: isActive ? "active" : "canceled",
      currentPeriodEnd: periodEnd,
      cancelAtPeriodEnd: data.scheduledChange?.action === "cancel",
    },
  });
}

// transaction.completed — first successful payment. Confirms the trial: flip
// the optimistic "trialing" row to "active" and clear the trial end date.
async function handleTransactionCompleted(data: BillingEventData) {
  const orgId = organizationIdFromCustomData(data.customData);
  if (!orgId) return;

  const sub = await prisma.subscription.findUnique({ where: { organizationId: orgId } });
  if (!sub) return;

  const planTier = planFromPriceId(data.items?.[0]?.price?.id);
  await prisma.subscription.update({
    where: { organizationId: orgId },
    data: {
      status: "active",
      trialEndsAt: null,
      ...(planTier ? { planTier } : {}),
      ...(data.customerId ? { paddleCustomerId: data.customerId } : {}),
    },
  });
}
