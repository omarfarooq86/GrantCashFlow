import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { sendEmail } from "@/lib/email";

// POST /api/chat/ticket — Send support ticket email to admin
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in to submit a ticket" }, { status: 401 });
  }

  try {
    const { subject, message } = await request.json();
    if (!subject || !message) {
      return NextResponse.json({ error: "Subject and message required" }, { status: 400 });
    }

    const userEmail = session.user.email || "unknown";
    const userName = session.user.name || "User";

    // Send email to admin
    await sendEmail({
      to: "omee00@gmail.com",
      subject: `[Support] ${subject} — from ${userEmail}`,
      react: TicketEmail({ userName, userEmail, subject, message }),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Ticket error:", error);
    return NextResponse.json({ error: "Failed to send ticket. Email us at omee00@gmail.com" }, { status: 500 });
  }
}

// Simple inline email template
function TicketEmail({ userName, userEmail, subject, message }: {
  userName: string; userEmail: string; subject: string; message: string;
}) {
  const React = require("react");
  return React.createElement("div", { style: { fontFamily: "sans-serif", padding: "20px" } },
    React.createElement("h2", null, "Support Ticket"),
    React.createElement("p", null, React.createElement("strong", null, "From: "), `${userName} (${userEmail})`),
    React.createElement("p", null, React.createElement("strong", null, "Subject: "), subject),
    React.createElement("p", null, React.createElement("strong", null, "Message: ")),
    React.createElement("p", { style: { whiteSpace: "pre-wrap", background: "#f5f5f5", padding: "12px", borderRadius: "8px" } }, message),
  );
}
