export interface Tier {
  name: "Monthly" | "Yearly";
  description: string;
  features: string[];
  highlight?: boolean;
  discount?: string;
  savings?: string;
}

// Note: Stripe price IDs deliberately do not live here. Checkout sessions are
// created server-side, so the browser never needs them.
export const TIERS: Tier[] = [
  {
    name: "Monthly",
    description: "Flexible, cancel anytime. Try it free for 14 days first — no card required.",
    features: [
      "100 AI proposal drafts per 30 days",
      "100 AI scores per 30 days",
      "Advanced grant matching",
      "Deadline calendar",
      "Document organization",
          "Export to PDF + DOCX",
      "Email support",
    ],
  },
  {
    name: "Yearly",
    description: "$144/year billed annually. Try it free for 14 days first — no card required.",
    features: [
      "100 AI proposal drafts per 30 days",
      "100 AI scores per 30 days",
      "Everything in Monthly",
      "Email support",
      "Annual billing",
    ],
    highlight: true,
    discount: "33%",
    savings: "72",
  },
];
