import { NextResponse } from "next/server";
import { paddle } from "@/lib/paddle-server";

// POST /api/webhook — Paddle webhook receiver with signature verification
export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("paddle-signature") || "";

  if (!process.env.PADDLE_NOTIFICATION_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  // Verify signature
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
  console.log(`📨 Paddle webhook verified: ${eventType}`);

  // Route to handler — add your business logic here
  try {
    switch (eventType) {
      case "subscription.created":
      case "subscription.updated":
      case "subscription.canceled":
      case "customer.created":
      case "customer.updated":
      case "transaction.completed":
        console.log(`   ✅ ${eventType} received (add DB sync logic here)`);
        break;
      default:
        console.log(`   ℹ️ Ignored: ${eventType}`);
    }
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error(`   Handler error:`, error);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }
}
