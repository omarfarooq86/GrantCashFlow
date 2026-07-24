import { NextResponse } from "next/server";
import { deepseek, AI_MODELS, AI_LIMITS } from "@/lib/ai";
import { rateLimit, LIMITS } from "@/lib/rate-limit";

// Public demo API — rate limited to 5 per hour per IP
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  const { allowed, remaining } = rateLimit(`demo:${ip}`, LIMITS.DEMO.max, LIMITS.DEMO.window);

  if (!allowed) {
    return NextResponse.json(
      { error: `Rate limit exceeded. ${remaining} tries remaining. Try again later.` },
      { status: 429 }
    );
  }

  try {
    const { program_name, mission, population, funding_need } = await request.json();

    if (!program_name || !mission) {
      return NextResponse.json(
        { error: "Program name and mission are required." },
        { status: 400 }
      );
    }

    const systemPrompt = `You are a professional grant writer with 20 years of experience. Write a compelling Executive Summary and Needs Statement for a grant proposal. Keep it concise but persuasive. Use concrete language. Total output should be 300-500 words. Format with markdown headings.`;

    const userPrompt = `Write a grant proposal executive summary and needs statement for:
- Program: ${program_name}
- Organization Mission: ${mission}
- Target Population: ${population || "Underserved community"}
- Funding Needed For: ${funding_need || "Program operations and expansion"}`;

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

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Demo API error:", error);
    return NextResponse.json(
      { error: "Failed to generate. Please try again." },
      { status: 500 }
    );
  }
}
