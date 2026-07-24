export interface Tier {
  name: "Monthly" | "Yearly";
  description: string;
  features: string[];
  priceId: string;
  highlight?: boolean;
  discount?: string;
  savings?: string;
}

export const TIERS: Tier[] = [
  {
    name: "Monthly",
    description: "Flexible, cancel anytime. 14-day free trial included.",
    features: [
      "100 AI proposal drafts/month",
      "100 AI scores/month",
      "Advanced grant matching",
      "Deadline calendar + email reminders",
      "Unlimited document storage",
      "Budget builder",
      "Team collaboration",
      "Export to PDF + DOCX",
      "Email support",
    ],
    priceId: process.env.NEXT_PUBLIC_PADDLE_MONTHLY_PRICE_ID!,
  },
  {
    name: "Yearly",
    description: "$144/year — 14-day free trial included.",
    features: [
      "150 AI proposal drafts/month",
      "150 AI scores/month",
      "Everything in Monthly",
      "Priority support",
      "Early access to new features",
    ],
    priceId: process.env.NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID!,
    highlight: true,
    discount: "33%",
    savings: "72",
  },
];
