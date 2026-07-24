import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { deepseek, AI_MODELS, AI_LIMITS } from "@/lib/ai";
import { checkProposalLimit } from "@/lib/usage-tracker";

// POST /api/proposals — Create a new proposal or generate AI draft
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { action, grantId, title, questionnaire } = body;

    // Get user's organization
    const organization = await prisma.organization.findFirst({
      where: { users: { some: { id: session.user.id } } },
      include: { documents: true },
    });

    if (!organization) {
      return NextResponse.json(
        { error: "Organization not found. Please complete onboarding." },
        { status: 400 }
      );
    }

    if (action === "generate") {
      // Check usage limits
      const usage = await checkProposalLimit(session.user.id);
      if (!usage.allowed) {
        return NextResponse.json(
          { error: usage.message },
          { status: 429 }
        );
      }
      return handleGenerate(organization, grantId, questionnaire);
    }

    // Simple create (no AI generation yet)
    if (action === "create") {
      const proposal = await prisma.proposal.create({
        data: {
          organizationId: organization.id,
          grantId: grantId || null,
          title: title || "Untitled Proposal",
          status: "draft",
          questionnaire: questionnaire || {},
          dueDate: grantId
            ? (await prisma.grant.findUnique({ where: { id: grantId } }))?.deadline
            : null,
        },
      });

      return NextResponse.json({ proposal });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Proposal API error:", error);
    return NextResponse.json(
      { error: "Failed to process proposal" },
      { status: 500 }
    );
  }
}

async function handleGenerate(
  organization: { id: string; name: string; mission: string | null; serviceArea: string | null },
  grantId: string | null,
  questionnaire: Record<string, string>
) {
  // Get or create grant — frontend passes a sourceId, create in DB if missing
  let grant = null;
  if (grantId) {
    grant = await prisma.grant.findFirst({
      where: { OR: [{ sourceId: grantId }, { id: grantId }] },
    });
    if (!grant) {
      // Create a placeholder grant record from the sourceId
      grant = await prisma.grant.create({
        data: {
          title: "Grant from search",
          funderName: "Unknown",
          description: "Grant details will be available in the proposal.",
          sourceId: grantId,
        },
      });
    }
  }

  // Get past successful proposals for context (RAG-lite)
  const pastProposals = await prisma.proposal.findMany({
    where: {
      organizationId: organization.id,
      status: "won",
    },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  // Get organization documents for context
  const documents = await prisma.document.findMany({
    where: { organizationId: organization.id },
    select: { name: true, type: true, content: true },
    take: 10,
  });

  // Determine grant type for tailored writing style
  const grantType = grant?.funderType === "government" ? "federal" : grant?.funderType === "corporate" ? "corporate" : "foundation";
  const toneGuide = grantType === "federal"
    ? "Use formal, structured language. Emphasize compliance, eligibility requirements, and measurable outcomes. Follow federal grant formatting conventions."
    : grantType === "corporate"
    ? "Use a business-like tone. Emphasize brand alignment, community relations impact, and measurable ROI. Keep it concise."
    : "Use compelling storytelling backed by data. Focus on mission alignment, community impact, and human stories. Foundation reviewers read for emotional connection.";

  // Build system prompt using the Proposal Writer skill architecture
  const systemPrompt = `You are an expert grant writer with 20 years of experience writing winning ${grantType} grant proposals. You specialize in ${grantType} grants for nonprofit organizations.

## Organization Context
- Name: ${organization.name}
- Mission: ${organization.mission || "Not provided"}
- Service Area: ${organization.serviceArea || "Not provided"}

## Past Successful Proposals (for style/tone reference)
${pastProposals.length > 0
  ? pastProposals.map((p, i) => `### ${p.title}\n${(p.content || "").slice(0, 800)}...`).join("\n\n")
  : "No past proposals available — use standard professional grant writing style."}

## Available Organization Documents
${documents.length > 0
  ? documents.map((d) => `- ${d.name} (${d.type}): ${(d.content || "").slice(0, 300)}`).join("\n")
  : "No documents uploaded — rely on the questionnaire answers."}

## Grant Being Applied To
${grant
  ? `- Title: ${grant.title}\n- Funder: ${grant.funderName}\n- Funder Type: ${grant.funderType}\n- Amount: $${grant.amount?.toLocaleString() || "Not specified"}\n- Deadline: ${grant.deadline || "Not specified"}\n- Requirements: ${grant.requirements || "See grant description"}\n- Full Description: ${grant.description}`
  : "General purpose proposal — adapt to any funder."}

## Writing Style
${toneGuide}

## Instructions
Write a complete grant proposal with ALL 8 sections below. Each section must be substantive (not placeholder text). Use the organization's documents and questionnaire answers to write specific, data-driven content. Put [brackets] only around genuinely unknown values (specific dollar amounts within budget, exact dates).

### Required Sections:
1. **Executive Summary** — One compelling paragraph that hooks the reader. State the problem, your solution, the funding request, and expected impact.
2. **Organization Background** — Who you are, your track record, key accomplishments. Why YOU are qualified to solve this problem.
3. **Needs Statement** — The problem with data and evidence. Why now? Who is affected? What happens without funding?
4. **Program Description** — Goals (broad), SMART objectives (specific, measurable), activities, timeline. How the program works day-to-day.
5. **Budget Narrative** — How every dollar will be spent. Personnel, supplies, indirect costs. Justify major line items.
6. **Impact & Evaluation** — How you will measure success. Data collection methods, metrics, reporting frequency.
7. **Sustainability Plan** — How the program continues after grant funding ends. Future funding sources, institutional commitment.
8. **Conclusion** — Strong closing. Reiterate the ask and the impact. Call to action.

Format in clean Markdown with ## headings for each section. Write 2000-3000 words total.`;

  // Build user prompt from questionnaire
  const userPrompt = `Please write a complete grant proposal based on my answers below:

${Object.entries(questionnaire)
  .map(([key, value]) => `**${key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}:** ${value}`)
  .join("\n\n")}

Generate a full, professional grant proposal now.`;

  // Generate with DeepSeek via OpenAI-compatible SDK
  try {
    const response = await deepseek.chat.completions.create({
      model: AI_MODELS.draft,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: AI_LIMITS.maxOutputTokens,
      temperature: AI_LIMITS.temperature,
    });

    const content = response.choices[0]?.message?.content || "";
    const title = questionnaire.program_name || grant?.title || "Untitled Proposal";

    // Save generated proposal
    const proposal = await prisma.proposal.create({
      data: {
        organizationId: organization.id,
        grantId: grant?.id || null,
        title: `Grant Proposal: ${title}`,
        status: "draft",
        content,
        questionnaire,
        dueDate: grant?.deadline || null,
        aiModel: AI_MODELS.draft,
      },
    });

    return NextResponse.json({ proposal, content });
  } catch (aiError) {
    console.error("DeepSeek generation error:", aiError);
    return NextResponse.json(
      { error: `AI generation failed: ${aiError instanceof Error ? aiError.message : "Unknown error"}` },
      { status: 500 }
    );
  }
}

// GET /api/proposals — List proposals for org
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const organization = await prisma.organization.findFirst({
    where: { users: { some: { id: session.user.id } } },
  });

  if (!organization) {
    return NextResponse.json({ proposals: [] });
  }

  const proposals = await prisma.proposal.findMany({
    where: { organizationId: organization.id },
    include: { grant: { select: { title: true, funderName: true, amount: true } } },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ proposals });
}
