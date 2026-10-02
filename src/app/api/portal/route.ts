import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getStripe } from "@/lib/stripe";

/**
 * Open the Stripe Billing Portal so a customer can update their card, view
 * invoices, or cancel a renewal.
 *
 * The customer id comes from the organization linked to the signed-in user —
 * never from a request parameter or an email lookup, either of which could
 * expose another customer's billing.
 */
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const org = await prisma.organization.findFirst({
      where: { users: { some: { id: session.user.id } } },
      include: { subscription: true },
    });
    const customerId = org?.subscription?.stripeCustomerId;

    if (!customerId) {
      return NextResponse.json(
        {
          error:
            "The billing portal is not available for this account. Email contact@grantcashflow.com to cancel a renewal or get billing help.",
        },
        { status: 409 }
      );
    }

    const origin =
      request.headers.get("origin") ||
      process.env.NEXT_PUBLIC_APP_URL ||
      new URL(request.url).origin;

    const portalSession = await getStripe().billingPortal.sessions.create({
      customer: customerId,
      return_url: `${origin}/dashboard/settings`,
    });

    if (!portalSession.url) throw new Error("Missing portal URL");

    return NextResponse.json({ url: portalSession.url }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Stripe billing portal failed:", error);
    return NextResponse.json(
      { error: "Could not open billing. Email contact@grantcashflow.com to cancel or request help." },
      { status: 502 }
    );
  }
}
