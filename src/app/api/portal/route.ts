import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// POST /api/portal — Create a Paddle customer portal session
export async function POST() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const org = await prisma.organization.findFirst({
      where: { users: { some: { id: session.user.id } } },
      include: { subscription: true },
    });

    let paddleCustomerId = org?.subscription?.paddleCustomerId;

    // If no paddleCustomerId (webhook hasn't fired yet), try to find by email
    if (!paddleCustomerId && session.user.email) {
      const apiKey = process.env.PADDLE_API_KEY!;
      const isProd = process.env.NEXT_PUBLIC_PADDLE_ENV === "production";
      const baseUrl = isProd ? "https://api.paddle.com" : "https://sandbox-api.paddle.com";

      try {
        const searchRes = await fetch(
          `${baseUrl}/customers?email=${encodeURIComponent(session.user.email)}`,
          { headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" } }
        );
        if (searchRes.ok) {
          const json = await searchRes.json();
          const customers = json.data || [];
          if (customers.length > 0) {
            paddleCustomerId = customers[0].id;
            // Save it for next time
            if (org) {
              await prisma.subscription.upsert({
                where: { organizationId: org.id },
                create: { organizationId: org.id, paddleCustomerId, planTier: "monthly", status: "trialing" },
                update: { paddleCustomerId },
              });
            }
          }
        }
      } catch {}
    }

    if (!paddleCustomerId) {
      return NextResponse.json(
        { error: "Billing portal will be available after your first Paddle transaction syncs. This happens within a few minutes of subscribing." },
        { status: 400 }
      );
    }

    // Create portal session
    const apiKey = process.env.PADDLE_API_KEY!;
    const isProd = process.env.NEXT_PUBLIC_PADDLE_ENV === "production";
    const baseUrl = isProd ? "https://api.paddle.com" : "https://sandbox-api.paddle.com";

    const res = await fetch(`${baseUrl}/customer-portal-sessions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ customer_id: paddleCustomerId }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to create portal session" }, { status: 500 });
    }

    const json = await res.json();
    const portalUrl = json.data?.url;
    if (!portalUrl) {
      return NextResponse.json({ error: "No portal URL returned" }, { status: 500 });
    }

    return NextResponse.json({ url: portalUrl });
  } catch (error) {
    console.error("Portal error:", error);
    return NextResponse.json({ error: "Failed to create portal session" }, { status: 500 });
  }
}
