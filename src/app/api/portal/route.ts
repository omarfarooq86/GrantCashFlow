import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const org = await prisma.organization.findFirst({ where: { users: { some: { id: session.user.id } } }, include: { subscription: true } });
    const customerId = org?.subscription?.paddleCustomerId;
    const apiKey = process.env.PADDLE_API_KEY;
    if (!customerId || !apiKey) return NextResponse.json({ error: "The billing portal is not available for this account. Email contact@grantcashflow.com to cancel a renewal or get billing help." }, { status: 409 });
    const baseUrl = process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "https://api.paddle.com" : "https://sandbox-api.paddle.com";
    const response = await fetch(baseUrl + "/customers/" + encodeURIComponent(customerId) + "/portal-sessions", { method: "POST", headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" }, body: JSON.stringify({}), cache: "no-store" });
    if (!response.ok) throw new Error("Portal unavailable");
    const data = await response.json();
    const url = data.data?.urls?.general?.overview;
    if (!url) throw new Error("Missing portal URL");
    return NextResponse.json({ url }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Could not open billing. Email contact@grantcashflow.com to cancel or request help." }, { status: 502 });
  }
}
