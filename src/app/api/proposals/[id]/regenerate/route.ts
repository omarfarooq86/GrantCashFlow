import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { deepseek, AI_MODELS } from "@/lib/ai";

// Regenerate a single section of a proposal
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { sectionName, sectionPrompt, fullProposal } = await request.json();

  if (!sectionName || !sectionPrompt) {
    return NextResponse.json({ error: "Section name and prompt required" }, { status: 400 });
  }

  const proposal = await prisma.proposal.findUnique({
    where: { id },
    include: { organization: true },
  });
  if (!proposal) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const prompt = `You are an expert grant writer. Rewrite the "${sectionName}" section of this grant proposal.

## Full Proposal Context
${fullProposal || proposal.content || ""}

## Organization
${proposal.organization?.name || ""} — ${proposal.organization?.mission || ""}

## Instructions
${sectionPrompt}

Write ONLY the "${sectionName}" section. Make it substantive (200-500 words). Use specific data where possible. Match the tone and style of the rest of the proposal. Format in Markdown.`;

  const response = await deepseek.chat.completions.create({
    model: AI_MODELS.draft,
    messages: [{ role: "user", content: prompt }],
    max_tokens: 1500,
    temperature: 0.6,
  });

  const content = response.choices[0]?.message?.content || "";

  return NextResponse.json({ section: sectionName, content });
}
