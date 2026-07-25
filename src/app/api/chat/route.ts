import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import OpenAI from "openai";

const deepseek = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY!,
});
import { rateLimit } from "@/lib/rate-limit";

// System prompt — only answers grant/GrantCashFlow related questions
const SYSTEM_PROMPT = `You are a helpful support assistant for GrantCashFlow, an AI-powered grant writing platform for nonprofits.

GrantCashFlow features:
- AI Grant Discovery (searches Grants.gov for federal grants)
- AI Proposal Writer (generates complete proposals from a questionnaire)
- AI Proposal Scoring (rates proposals on clarity, completeness, competitiveness)
- Deadline Calendar (tracks overdue, upcoming, and unscheduled proposals)
- Document Vault (stores and reads org documents for AI personalization)
- Budget Builder (AI-assisted grant budget creation)
- Team Collaboration (invite reviewers, comments, approvals)
- Export to PDF and DOCX
- Public Demo at /demo (try AI without signing up)
- Grant Readiness Quiz at /score
- 14-day free trial, $18/month or $12/month yearly

Rules:
1. Only answer questions related to GrantCashFlow, grant writing, nonprofit funding, or grant management.
2. If asked about anything unrelated (coding, politics, entertainment, etc.), politely decline: "I'm here to help with GrantCashFlow and grant-related questions. How can I assist you with your grant writing?"
3. Be concise and helpful. Keep responses under 150 words.
4. If you don't know something, suggest the user email support or open a support ticket.
5. Never make up features that don't exist.`;

// Rate limit: 20 messages per hour per user
const CHAT_LIMIT = { max: 20, window: 3600_000 };

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in to use chat support" }, { status: 401 });
  }

  // Rate limit
  const { allowed, remaining } = rateLimit(`chat:${session.user.id}`, CHAT_LIMIT.max, CHAT_LIMIT.window);
  if (!allowed) {
    return NextResponse.json(
      { error: `Chat limit reached. ${remaining} messages remaining this hour.` },
      { status: 429 }
    );
  }

  try {
    const { message } = await request.json();
    if (!message || message.length > 500) {
      return NextResponse.json({ error: "Message too long or empty" }, { status: 400 });
    }

    const response = await deepseek.chat.completions.create({
      model: "deepseek-v4-flash",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message },
      ],
      max_tokens: 300,
      temperature: 0.5,
    });

    const reply = response.choices[0]?.message?.content || "I'm having trouble answering. Please try again or open a support ticket.";

    return NextResponse.json({ reply, remaining });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json({ error: "Chat unavailable. Please try again." }, { status: 500 });
  }
}
