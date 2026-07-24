import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-06-24.dahlia",
  typescript: true,
});

// Simplified pricing: 2 tiers
export const PLANS = {
  free: {
    name: "Free Trial",
    priceId: null,
    amount: 0,
    activeGrants: 2,
    aiDraftsPerMonth: 5,
    features: [
      "AI proposal writer (5 drafts/mo)",
      "Basic grant search",
      "Deadline calendar",
      "Document storage (5 docs)",
    ],
  },
  monthly: {
    name: "Monthly",
    priceId: process.env.STRIPE_MONTHLY_PRICE_ID!,
    amount: 18,
    activeGrants: -1,
    aiDraftsPerMonth: -1,
    features: [
      "Unlimited AI proposal drafts",
      "Advanced grant matching",
      "Deadline calendar + email reminders",
      "Unlimited document storage",
      "AI proposal scoring",
      "Budget builder",
      "Team collaboration",
      "Export to PDF",
      "Email support",
    ],
  },
  yearly: {
    name: "Yearly",
    priceId: process.env.STRIPE_YEARLY_PRICE_ID!,
    amount: 12,
    activeGrants: -1,
    aiDraftsPerMonth: -1,
    features: [
      "Everything in Monthly",
      "Save 33% ($144/year vs $216)",
      "Priority support",
      "Early access to new features",
    ],
  },
} as const;
