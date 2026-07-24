import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// POST /api/grants/save — Save or unsave a grant
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { sourceId, title, funderName, description, amount, deadline, category, funderType } =
    await request.json();

  const organization = await prisma.organization.findFirst({
    where: { users: { some: { id: session.user.id } } },
  });

  if (!organization) {
    return NextResponse.json({ error: "Organization not found" }, { status: 400 });
  }

  // Upsert grant
  const grant = await prisma.grant.upsert({
    where: { sourceId },
    create: {
      title,
      funderName,
      funderType,
      amount,
      deadline: deadline ? new Date(deadline) : null,
      category,
      description,
      sourceId,
    },
    update: {
      title,
      funderName,
      amount,
      deadline: deadline ? new Date(deadline) : null,
      description,
    },
  });

  // Toggle saved status
  const existing = await prisma.savedGrant.findUnique({
    where: {
      organizationId_grantId: {
        organizationId: organization.id,
        grantId: grant.id,
      },
    },
  });

  if (existing) {
    await prisma.savedGrant.delete({ where: { id: existing.id } });
    return NextResponse.json({ saved: false, grant });
  }

  await prisma.savedGrant.create({
    data: {
      organizationId: organization.id,
      grantId: grant.id,
      isInterested: true,
    },
  });

  return NextResponse.json({ saved: true, grant });
}
