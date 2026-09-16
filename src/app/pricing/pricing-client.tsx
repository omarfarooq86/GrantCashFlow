import Link from "next/link";
import { TIERS } from "./tiers";
import { CheckCircle2 } from "lucide-react";
export function PricingClient() {
  return <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
    {TIERS.map(tier => <section key={tier.name} className="rounded-2xl border border-violet-200/40 bg-white p-8">
      <h2 className="font-heading text-2xl font-semibold">{tier.name}</h2>
      <p className="mt-2 text-sm text-foreground/70">{tier.description}</p>
      <p className="mt-6"><strong className="text-4xl">{tier.name === "Yearly" ? "$144" : "$18"}</strong> USD / {tier.name === "Yearly" ? "year" : "month"}</p>
      {tier.name === "Yearly" && <p className="mt-2 text-sm">$12/month equivalent, billed as one $144 annual payment. Save $72 compared with 12 monthly payments.</p>}
      <ul className="mt-8 space-y-3">{tier.features.map(feature => <li key={feature} className="flex gap-2 text-sm"><CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />{feature}</li>)}</ul>
      <Link href="/register" className="mt-8 inline-flex rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Start a free trial</Link>
      <Link href="/checkout" className="mt-4 block text-sm underline">Already have an account? Choose a subscription</Link>
    </section>)}
  </div>;
}
