import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { deepseek, AI_MODELS, AI_LIMITS } from "@/lib/ai";
import { checkScoreLimit } from "@/lib/usage-tracker";

interface ScoreResult {
  overall: number;
  clarity: number;
  completeness: number;
  competitiveness: number;
  structure: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    // Check usage limits
    const usage = await checkScoreLimit(session.user.id);
    if (!usage.allowed) {
      return NextResponse.json({ error: usage.message }, { status: 429 });
    }

    const { content, grantTitle } = await request.json();
    if (!content) return NextResponse.json({ error: "Content required" }, { status: 400 });

    const prompt = `You are an expert grant reviewer. Score the following grant proposal on a scale of 1-100 for each category. Be honest and constructive — inflated scores help no one.

Proposal content:
${content.slice(0, 8000)}

Return ONLY valid JSON (no markdown, no extra text):
{
  "overall": number (1-100 overall quality score),
  "clarity": number (1-100 how clear and persuasive the writing is),
  "completeness": number (1-100 whether all required sections are present),
  "competitiveness": number (1-100 likelihood of winning against other applicants),
  "structure": number (1-100 organization and logical flow),
  "feedback": "One paragraph of honest overall assessment",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "improvements": ["specific improvement 1", "specific improvement 2", "specific improvement 3"]
}`;

    const response = await deepseek.chat.completions.create({
      model: AI_MODELS.classify,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1000,
      temperature: 0.3,
    });

    const text = response.choices[0]?.message?.content || "";
    // Extract JSON from response (handle markdown code blocks)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const score: ScoreResult = jsonMatch ? JSON.parse(jsonMatch[0]) : {
      overall: 50, clarity: 50, completeness: 50, competitiveness: 50, structure: 50,
      feedback: "Unable to score this proposal.",
      strengths: [], improvements: [],
    };

    return NextResponse.json({ score });
  } catch (error) {
    console.error("Scoring error:", error);
    return NextResponse.json({ error: "Scoring failed" }, { status: 500 });
  }
}
