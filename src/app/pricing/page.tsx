import { headers } from "next/headers";
import { PricingClient } from "./pricing-client";
import { Sparkles } from "lucide-react";

export const metadata = {
  title: "Pricing — GrantCashFlow",
  description: "Simple pricing for AI-powered grant writing. 14-day free trial on all plans.",
};

export default async function PricingPage() {
  const heads = await headers();
  const country = heads.get("x-vercel-ip-country") || null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="text-center mb-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary/60">Pricing</p>
        <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-lg text-foreground/70">14-day free trial on all plans. Cancel anytime.</p>
      </div>

      <PricingClient country={country} />
    </div>
  );
}
