import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

// Paid entitlements must come from a verified payment-provider event.
export async function POST() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ error: "Choose a subscription at checkout. Access is activated after payment-provider confirmation.", checkoutUrl: "/checkout" }, { status: 409 });
}
