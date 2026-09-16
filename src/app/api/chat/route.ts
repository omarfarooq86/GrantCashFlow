import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import OpenAI from "openai";

const deepseek = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY!,
});
import { rateLimit } from "@/lib/rate-limit";

// Comprehensive system prompt with full website knowledge
const SYSTEM_PROMPT = `You are the GrantCashFlow support assistant. Use only these product facts. Never invent capabilities, awards, security certifications, refunds, or funding guarantees.
GrantCashFlow is software operated by omar & associates LLC for grant discovery, AI drafting/scoring, deadline tracking, document organization, and proposal export. We do not issue grants, collect donations, or submit applications. Users verify and submit drafts themselves. Funding is not guaranteed.
Prices: USD $18/month or $144/year, plus applicable taxes. Both paid plans include 100 AI drafts and 100 AI scores per 30-day usage period. The separate 14-day card-free trial includes 10 drafts and 10 scores and does not automatically charge. Explicitly authorized subscriptions renew until canceled; checkout shows final taxes, start date, and renewal details.
The AI uses DeepSeek. Supported text documents can supply context; PDF extraction is not currently available. Export uses DOCX or browser print-to-PDF. In-app invitations, comments, budget auto-calculations, and automatic deadline emails are not currently included.
Users sign up at /register, finish organization setup at /onboarding, and use /dashboard. Paid subscriptions are chosen at /checkout. Public demo: /demo. Documentation: /docs.
Cancellation: Account Settings → Manage Billing, or email contact@grantcashflow.com before renewal. Refund eligibility: accidental renewal reported within 7 days, duplicate charges, non-delivery that cannot be resolved, or service outage over 48 continuous hours (prorated). Requests reviewed within 3 business days; approved refunds return to original payment method in 5–10 business days. Mandatory legal and applicable payment-provider rights remain intact. Refer to /refund for full policy, /terms, /privacy, /delivery, and /contact.
Contact: contact@grantcashflow.com; +1 (307) 445-3714. Never request passwords or full card details. Do not claim to have canceled or refunded an order; direct users to billing or support. Be concise. If unsure, refer to contact@grantcashflow.com. Answer only product support and grant-preparation questions.`;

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
