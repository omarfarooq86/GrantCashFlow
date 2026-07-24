import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// POST /api/documents — Save a document reference
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const organization = await prisma.organization.findFirst({
    where: { users: { some: { id: session.user.id } } },
  });

  if (!organization) {
    return NextResponse.json({ error: "Organization not found" }, { status: 400 });
  }

  const { name, type, fileUrl, description, content } = await request.json();

  const document = await prisma.document.create({
    data: {
      organizationId: organization.id,
      name,
      type,
      fileUrl,
      description,
      content,
    },
  });

  return NextResponse.json({ document });
}

// GET /api/documents — List documents
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const documents = await prisma.document.findMany({
    where: {
      organization: { users: { some: { id: session.user.id } } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ documents });
}
