import { prisma } from "@/lib/db";

/**
 * Track and enforce usage limits for AI features.
 * Trial users get limited proposals. Paid users get fair-use caps.
 */

const MONTH_MS = 30 * 24 * 60 * 60 * 1000;

interface UsageResult {
  allowed: boolean;
  used: number;
  limit: number;
  message: string;
}

export async function checkProposalLimit(userId: string): Promise<UsageResult> {
  return checkLimit(userId, "proposal", "proposalCount", "proposalResetAt");
}

export async function checkScoreLimit(userId: string): Promise<UsageResult> {
  return checkLimit(userId, "score", "scoreCount", "scoreResetAt");
}

async function checkLimit(
  userId: string,
  type: string,
  countField: string,
  resetField: string
): Promise<UsageResult> {
  // Find user's org and subscription
  const org = await prisma.organization.findFirst({
    where: { users: { some: { id: userId } } },
    include: { subscription: true },
  });

  if (!org) {
    return { allowed: true, used: 0, limit: 999, message: "No org found" };
  }

  const sub = org.subscription;
  const planTier = sub?.planTier || "free";

  // Determine limits
  const isTrialing = planTier === "free";
  const proposalLimit = isTrialing ? 10 : 100;
  const scoreLimit = isTrialing ? 10 : 100;

  const limit = type === "proposal" ? proposalLimit : scoreLimit;

  // Get or create usage record
  let usage = await prisma.usage.findUnique({ where: { organizationId: org.id } });

  if (!usage) {
    usage = await prisma.usage.create({
      data: {
        organizationId: org.id,
        proposalCount: 0,
        proposalResetAt: new Date(Date.now() + MONTH_MS),
        scoreCount: 0,
        scoreResetAt: new Date(Date.now() + MONTH_MS),
      },
    });
  }

  // Reset counters if period expired
  const now = new Date();
  const field = countField as "proposalCount" | "scoreCount";
  const resetFieldName = resetField as "proposalResetAt" | "scoreResetAt";

  if (usage[resetFieldName] < now) {
    await prisma.usage.update({
      where: { organizationId: org.id },
      data: {
        [field]: 0,
        [resetFieldName]: new Date(Date.now() + MONTH_MS),
      },
    });
    usage = { ...usage, [field]: 0, [resetFieldName]: new Date(Date.now() + MONTH_MS) };
  }

  const used = usage[field] + 1;
  const allowed = used <= limit;

  if (allowed) {
    // Increment counter
    await prisma.usage.update({
      where: { organizationId: org.id },
      data: { [field]: used },
    });
  }

  return {
    allowed,
    used: usage[field],
    limit,
    message: allowed
      ? `${used}/${limit} ${type}s used this month`
      : `Limit reached: ${limit} ${type}s per month. Upgrade for more.`,
  };
}
