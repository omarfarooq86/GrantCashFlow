import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType,
} from "docx";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const proposal = await prisma.proposal.findUnique({
    where: { id },
    include: { grant: true, organization: true },
  });
  if (!proposal) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const content = proposal.content || "";
  // Parse markdown sections
  const sections = content.split(/^## /m).filter(Boolean);
  const title = sections[0]?.split("\n")[0] || proposal.title;
  const body = sections.length > 1 ? sections.slice(1) : sections;

  const children: Paragraph[] = [];

  // Title
  children.push(
    new Paragraph({ text: proposal.title, heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER, spacing: { after: 100 } }),
    new Paragraph({
      children: [
        new TextRun({ text: `Prepared for: ${proposal.grant?.funderName || "Grant Application"}`, size: 22, color: "555555" }),
        new TextRun({ text: `    |    ${new Date().toLocaleDateString()}`, size: 22, color: "555555" }),
      ],
      alignment: AlignmentType.CENTER, spacing: { after: 60 },
    }),
    new Paragraph({
      children: [new TextRun({ text: `Organization: ${proposal.organization?.name || "N/A"}`, size: 22, color: "555555" })],
      alignment: AlignmentType.CENTER, spacing: { after: 300 },
    }),
    new Paragraph({ children: [new TextRun({ text: "_".repeat(60), color: "CCCCCC", size: 16 })], spacing: { after: 200 } })
  );

  // Parse each section
  for (const block of body) {
    const lines = block.trim().split("\n");
    const heading = lines[0]?.replace(/^#+ /, "").trim();
    const bodyText = lines.slice(1).join("\n").trim();

    if (heading) {
      children.push(
        new Paragraph({ text: heading, heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 120 } })
      );
    }
    if (bodyText) {
      // Split paragraphs by double newlines
      const paragraphs = bodyText.split(/\n\n+/);
      for (const para of paragraphs) {
        const cleaned = para.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\(.+?\)/g, "$1").replace(/^- /gm, "• ").trim();
        if (cleaned) {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: cleaned, size: 24 })],
              spacing: { after: 120 },
            })
          );
        }
      }
    }
  }

  const doc = new Document({
    styles: {
      default: { document: { run: { font: "Georgia", size: 24 } } },
    },
    sections: [{ children }],
  });

  const buffer = await Packer.toBuffer(doc);
  const bytes = new Uint8Array(buffer as unknown as ArrayBuffer);

  return new Response(bytes, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${proposal.title.replace(/[^a-zA-Z0-9]/g, '_')}.docx"`,
    },
  });
}
