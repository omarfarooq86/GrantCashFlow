import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();

    const organization = await prisma.organization.create({
      data: {
        name: data.orgName,
        ein: data.ein || null,
        mission: data.mission || null,
        website: data.website || null,
        annualBudget: data.annualBudget ? parseFloat(data.annualBudget) : null,
        employeeCount: parseInt(data.employeeCount) || 1,
        serviceArea: data.serviceArea || null,
        users: {
          connect: { id: session.user.id },
        },
        subscription: {
          create: {
            planTier: "free",
            status: "trialing",
            trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          },
        },
      },
    });

    return NextResponse.json({ success: true, organization });
  } catch (error) {
    console.error("Create organization error:", error);
    return NextResponse.json({ error: "Failed to create organization" }, { status: 500 });
  }
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const organization = await prisma.organization.findFirst({
    where: { users: { some: { id: session.user.id } } },
    include: { subscription: true },
  });

  return NextResponse.json({ organization });
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();

    const org = await prisma.organization.findFirst({
      where: { users: { some: { id: session.user.id } } },
    });

    if (!org) {
      return NextResponse.json({ error: "Organization not found" }, { status: 404 });
    }

    const updated = await prisma.organization.update({
      where: { id: org.id },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.ein !== undefined && { ein: data.ein || null }),
        ...(data.mission !== undefined && { mission: data.mission || null }),
        ...(data.website !== undefined && { website: data.website || null }),
        ...(data.annualBudget !== undefined && { annualBudget: data.annualBudget ? parseFloat(data.annualBudget) : null }),
        ...(data.employeeCount !== undefined && { employeeCount: parseInt(data.employeeCount) || 1 }),
        ...(data.serviceArea !== undefined && { serviceArea: data.serviceArea || null }),
      },
    });

    return NextResponse.json({ success: true, organization: updated });
  } catch (error) {
    console.error("Update organization error:", error);
    return NextResponse.json({ error: "Failed to update organization" }, { status: 500 });
  }
}
