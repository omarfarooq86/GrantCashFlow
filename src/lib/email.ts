import { Resend } from "resend";
import { WelcomeEmail } from "@/emails/welcome";
import { Day3Email } from "@/emails/day3-tips";
import { Day7Email } from "@/emails/day7-checkin";
import { Day14Email } from "@/emails/day14-upgrade";

export const resend = new Resend(process.env.RESEND_API_KEY!);

export const EMAIL_FROM = process.env.EMAIL_FROM || "GrantCashFlow <hello@grantcashflow.ai>";

export async function sendEmail({
  to,
  subject,
  react,
}: {
  to: string;
  subject: string;
  react: React.ReactElement;
}) {
  // Skip in dev unless explicitly configured
  if (process.env.NODE_ENV === "development" && !process.env.RESEND_API_KEY) {
    console.log(`[DEV] Would send email to ${to}: ${subject}`);
    return { success: true, data: null };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: EMAIL_FROM,
      to,
      subject,
      react,
    });

    if (error) {
      console.error("Failed to send email:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Email error:", error);
    return { success: false, error };
  }
}

// Send welcome email when user registers
export async function sendWelcomeEmail(email: string, name: string) {
  return sendEmail({
    to: email,
    subject: "Welcome to GrantCashFlow! 🎉 Start your 14-day free trial",
    react: WelcomeEmail({ name }),
  });
}

// These are called by a cron job or admin trigger in production
export async function sendDay3Email(email: string, name: string) {
  return sendEmail({
    to: email,
    subject: "3 tips for better AI grant proposals",
    react: Day3Email({ name }),
  });
}

export async function sendDay7Email(email: string, name: string) {
  return sendEmail({
    to: email,
    subject: "Halfway through your trial — how's it going?",
    react: Day7Email({ name }),
  });
}

export async function sendDay14Email(email: string, name: string) {
  return sendEmail({
    to: email,
    subject: "Your trial is ending — here's what you've built",
    react: Day14Email({ name }),
  });
}
