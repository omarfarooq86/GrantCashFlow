import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// POST /api/organization/upgrade-self — Called after Paddle checkout success
// Updates the subscription plan in our database without Paddle webhook dependency
export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const org = await prisma.organization.findFirst({
    where: { users: { some: { id: session.user.id } } },
  });

  if (!org) {
    return NextResponse.json({ error: "Organization not found" }, { status: 404 });
  }

  // Default to monthly unless yearly was selected
  const sub = await prisma.subscription.findUnique({ where: { organizationId: org.id } });

  // If already has a paid plan, don't override
  if (sub && sub.planTier !== "free" && sub.status === "active") {
    return NextResponse.json({ success: true, planTier: sub.planTier });
  }

  // Set to monthly by default (Paddle will send the exact plan via webhook later)
  await prisma.subscription.upsert({
    where: { organizationId: org.id },
    create: {
      organizationId: org.id,
      planTier: "monthly",
      status: "trialing",
      trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
    update: {
      planTier: sub?.planTier === "free" ? "monthly" : undefined,
      status: "trialing",
      trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
  });

  return NextResponse.json({ success: true });
}
