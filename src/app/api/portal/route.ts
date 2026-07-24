import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// POST /api/portal — Create a Paddle customer portal session via REST API
export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Resolve Paddle customer ID server-side from the session — never from client
    const org = await prisma.organization.findFirst({
      where: { users: { some: { id: session.user.id } } },
      include: { subscription: true },
    });

    const paddleCustomerId = org?.subscription?.paddleCustomerId;
    if (!paddleCustomerId) {
      return NextResponse.json(
        { error: "No subscription found. Subscribe first to access billing portal." },
        { status: 400 }
      );
    }

    // Create a customer portal session via Paddle REST API
    const apiKey = process.env.PADDLE_API_KEY!;
    const isProd = process.env.NEXT_PUBLIC_PADDLE_ENV === "production";
    const baseUrl = isProd
      ? "https://api.paddle.com"
      : "https://sandbox-api.paddle.com";

    const res = await fetch(`${baseUrl}/customer-portal-sessions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ customer_id: paddleCustomerId }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      console.error("Paddle portal error:", err);
      return NextResponse.json(
        { error: "Failed to create portal session" },
        { status: 500 }
      );
    }

    const json = await res.json();
    const portalUrl = json.data?.url;

    if (!portalUrl) {
      return NextResponse.json({ error: "No portal URL returned" }, { status: 500 });
    }

    return NextResponse.json({ url: portalUrl });
  } catch (error) {
    console.error("Portal error:", error);
    return NextResponse.json(
      { error: "Failed to create portal session" },
      { status: 500 }
    );
  }
}
