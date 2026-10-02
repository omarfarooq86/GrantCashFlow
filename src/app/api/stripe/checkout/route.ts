import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getStripe, planTierToPriceId, type PlanTier } from "@/lib/stripe";

/**
 * Create a Stripe Checkout Session for the signed-in user's organization.
 *
 * The session is created here, on the server, which is what makes the whole
 * payment flow trustworthy: we stamp `client_reference_id` and the metadata
 * ourselves, so the webhook can resolve which organization paid from data the
 * server wrote. Nothing about the paying organization is accepted from the
 * request body.
 */
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const plan: PlanTier | null =
      body?.plan === "monthly" || body?.plan === "yearly" ? body.plan : null;
    if (!plan) {
      return NextResponse.json({ error: "Choose a monthly or yearly subscription." }, { status: 400 });
    }

    const priceId = planTierToPriceId(plan);
    if (!priceId) {
      return NextResponse.json(
        { error: "Online checkout is currently unavailable. Email contact@grantcashflow.com for help." },
        { status: 503 }
      );
    }

    const org = await prisma.organization.findFirst({
      where: { users: { some: { id: session.user.id } } },
      include: { subscription: true },
    });
    if (!org) {
      return NextResponse.json(
        { error: "Please finish organization setup before choosing a subscription." },
        { status: 409 }
      );
    }

    const origin =
      request.headers.get("origin") ||
      process.env.NEXT_PUBLIC_APP_URL ||
      new URL(request.url).origin;

    const existingCustomerId = org.subscription?.stripeCustomerId ?? null;

    const checkoutSession = await getStripe().checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      // Reuse the Stripe customer when we already have one so billing history
      // and the customer portal stay attached to a single customer record.
      ...(existingCustomerId
        ? { customer: existingCustomerId }
        : { customer_email: session.user.email ?? undefined }),
      client_reference_id: org.id,
      metadata: { organizationId: org.id },
      // Carried onto the subscription itself, so later
      // customer.subscription.* events remain attributable to this org.
      subscription_data: { metadata: { organizationId: org.id } },
      allow_promotion_codes: true,
      success_url: `${origin}/welcome?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
    });

    if (!checkoutSession.url) {
      return NextResponse.json({ error: "Could not start checkout. Please try again." }, { status: 502 });
    }

    // Never cache a payment redirect.
    return NextResponse.json(
      { url: checkoutSession.url },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Stripe checkout session failed:", error);
    return NextResponse.json(
      { error: "Could not start checkout. Please try again or contact contact@grantcashflow.com." },
      { status: 502 }
    );
  }
}
