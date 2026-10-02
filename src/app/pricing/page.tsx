import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { PurchaseInformation } from "@/components/purchase-information";
import { PricingClient } from "./pricing-client";


export const metadata = {
  title: "Pricing — GrantCashFlow",
  alternates: { canonical: "/pricing" },
  description: "Simple pricing for AI-powered grant writing. 14-day free trial, no card required.",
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
        <p className="mt-4 text-lg text-foreground/70">Try it free for 14 days — no card required. Subscribe when you're ready.</p>
      </div>

      <PricingClient />
      <PurchaseInformation />
      <SiteFooter className="mt-12" />
    </div>
  );
}
