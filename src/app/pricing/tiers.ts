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
      "100 AI proposal drafts per 30 days",
      "100 AI scores per 30 days",
      "Advanced grant matching",
      "Deadline calendar",
      "Document organization",
          "Export to PDF + DOCX",
      "Email support",
    ],
    priceId: process.env.NEXT_PUBLIC_PADDLE_MONTHLY_PRICE_ID!,
  },
  {
    name: "Yearly",
    description: "$144/year — 14-day free trial included.",
    features: [
      "100 AI proposal drafts per 30 days",
      "100 AI scores per 30 days",
      "Everything in Monthly",
      "Email support",
      "Annual billing",
    ],
    priceId: process.env.NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID!,
    highlight: true,
    discount: "33%",
    savings: "72",
  },
];
