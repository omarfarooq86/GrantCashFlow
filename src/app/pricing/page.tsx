import Link from "next/link";
import { LegalLinks } from "@/components/legal-links";
import { BusinessDetails } from "@/components/business-details";
import { PurchaseInformation } from "@/components/purchase-information";
import { PricingClient } from "./pricing-client";


export const metadata = {
  title: "Pricing — GrantCashFlow",
  alternates: { canonical: "/pricing" },
  description: "Simple pricing for AI-powered grant writing. 14-day free trial on all plans.",
};

export default async function PricingPage() {


  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <Link href="/" className="text-primary underline">GrantCashFlow home</Link>
      <div className="text-center mb-16 mt-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary/60">Pricing</p>
        <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-lg text-foreground/70">14-day free trial on all plans. Cancel anytime.</p>
      </div>

      <PricingClient />
      <PurchaseInformation />
      <footer className="mt-12 space-y-8 border-t pt-8"><LegalLinks /><BusinessDetails /></footer>
    </div>
  );
}
