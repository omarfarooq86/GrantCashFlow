import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { deepseek, AI_MODELS } from "@/lib/ai";

// AI Grant Research — like GrantCopilot's Compass feature
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const proposal = await prisma.proposal.findUnique({
    where: { id },
    include: { grant: true },
  });
  if (!proposal) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const grantTitle = proposal.grant?.title || proposal.title;
  const funder = proposal.grant?.funderName || "various funders";

  const prompt = `You are a grant research analyst. Research the following grant opportunity and provide a structured report. Use your knowledge to provide realistic data, statistics, and benchmarks.

## Grant to Research
- Title: ${grantTitle}
- Funder: ${funder}

## Instructions
Provide a comprehensive research report with these sections. Use realistic numbers and cite credible sources where possible.

1. **Funding History** — Typical award amounts for similar grants. Average, minimum, maximum. Number of awards given annually.
2. **Success Rate** — Estimated competition level and acceptance rate percentage.
3. **Key Statistics** — 3-5 relevant statistics about the problem this grant addresses. Include citations.
4. **Budget Benchmarks** — Typical budget breakdown for similar projects (personnel %, supplies %, admin %, etc.)
5. **Winning Strategies** — 3 specific strategies that successful applicants use for this type of grant.
6. **Common Pitfalls** — 3 common reasons applications get rejected for this grant type.
7. **Timeline Recommendations** — When to start preparing, key milestones before deadline.

Format in Markdown with ## headings for each section. Be specific and data-driven.`;

  const response = await deepseek.chat.completions.create({
    model: AI_MODELS.draft,
    messages: [{ role: "user", content: prompt }],
    max_tokens: 2000,
    temperature: 0.5,
  });

  const research = response.choices[0]?.message?.content || "";

  return NextResponse.json({ research });
}
