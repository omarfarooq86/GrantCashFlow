import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// POST /api/organization/[id]/upgrade — Upgrade subscription plan (no Stripe required)
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { plan } = await request.json();

  if (!["monthly", "yearly"].includes(plan)) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  // Verify org belongs to user
  const org = await prisma.organization.findFirst({
    where: { id, users: { some: { id: session.user.id } } },
    include: { subscription: true },
  });

  if (!org) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Update subscription
  await prisma.subscription.upsert({
    where: { organizationId: org.id },
    create: {
      organizationId: org.id,
      planTier: plan,
      status: "active",
    },
    update: {
      planTier: plan,
      status: "active",
    },
  });

  return NextResponse.json({ success: true, plan });
}
