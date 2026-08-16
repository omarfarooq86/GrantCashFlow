import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// POST /api/organization/upgrade-self — Called when user selects a plan at checkout
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let plan = "monthly";
  try {
    const body = await request.json();
    if (body.plan === "yearly") plan = "yearly";
  } catch {}

  const org = await prisma.organization.findFirst({
    where: { users: { some: { id: session.user.id } } },
  });

  if (!org) {
    return NextResponse.json({ error: "Organization not found" }, { status: 404 });
  }

  const sub = await prisma.subscription.findUnique({ where: { organizationId: org.id } });

  // Don't downgrade an already active paid plan
  if (sub && sub.planTier !== "free" && sub.status === "active") {
    return NextResponse.json({ success: true, planTier: sub.planTier, organizationId: org.id });
  }

  // Save the selected plan immediately
  await prisma.subscription.upsert({
    where: { organizationId: org.id },
    create: {
      organizationId: org.id,
      planTier: plan,
      status: "trialing",
      trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
    update: {
      planTier: plan,
      status: "trialing",
      trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
  });

  return NextResponse.json({ success: true, planTier: plan, organizationId: org.id });
}
