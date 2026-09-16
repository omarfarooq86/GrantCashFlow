"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { usePaddle } from "@/components/providers/paddle-provider";
import { PurchaseInformation } from "@/components/purchase-information";
import { LegalLinks } from "@/components/legal-links";
export default function CheckoutPage() {
  const paddle = usePaddle();
  const [accepted, setAccepted] = useState(false);
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState("");
  async function openCheckout(plan: "monthly" | "yearly") {
    if (!accepted || opening) return;
    const priceId = plan === "monthly" ? process.env.NEXT_PUBLIC_PADDLE_MONTHLY_PRICE_ID : process.env.NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID;
    if (!paddle || !priceId) { setError("Online checkout is currently unavailable. Continue your trial or contact contact@grantcashflow.com for help."); return; }
    setOpening(true); setError("");
    try {
      const res = await fetch("/api/organization");
      if (!res.ok) throw new Error("Please sign in before choosing a subscription.");
      const { organization } = await res.json();
      if (!organization?.id) throw new Error("Please finish organization setup before choosing a subscription.");
      paddle.Checkout.open({items: [{priceId, quantity: 1}], customData: {organizationId: organization.id}, settings: {displayMode: "overlay", variant: "one-page", allowLogout: false, successUrl: window.location.origin + "/dashboard"}});
    } catch (err) { setError(err instanceof Error ? err.message : "Could not open checkout. Please try again or contact support."); }
    finally { setOpening(false); }
  }
  return <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
    <Link href="/" className="font-heading text-xl font-bold text-primary">GrantCashFlow</Link>
    <h1 className="mt-10 font-heading text-3xl font-bold">Choose a subscription</h1>
    <p className="mt-3 leading-7">Software provided by omar &amp; associates LLC. Review the price, taxes, payment provider, and first charge date at checkout before confirming your order.</p>
    <PurchaseInformation />
    <label className="my-8 flex items-start gap-3 text-sm leading-6"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0" checked={accepted} onChange={e => setAccepted(e.target.checked)} /><span>I agree to the <Link className="underline" href="/terms">Terms of Service</Link>, acknowledge the <Link className="underline" href="/privacy">Privacy Policy</Link> and <Link className="underline" href="/refund">Refund &amp; Cancellation Policy</Link>, and understand that a subscription renews until canceled. I will review the final charge and renewal details before authorizing payment.</span></label>
    <div className="grid gap-6 sm:grid-cols-2">
      <section className="rounded-xl border p-6"><h2 className="text-xl font-semibold">Monthly</h2><p className="my-4">USD $18 per month, plus applicable tax.</p><Button disabled={!accepted || opening} onClick={() => openCheckout("monthly")}>Continue with Monthly</Button></section>
      <section className="rounded-xl border p-6"><h2 className="text-xl font-semibold">Yearly</h2><p className="my-4">USD $144 per year, plus applicable tax.</p><Button disabled={!accepted || opening} onClick={() => openCheckout("yearly")}>Continue with Yearly</Button></section>
    </div>
    {error && <p role="alert" className="mt-6 rounded-lg border border-red-200 p-4 text-sm text-red-800">{error}</p>}
    <p className="my-8 text-sm"><Link href="/onboarding" className="underline">Set up your organization</Link>{" · "}<Link href="/dashboard" className="underline">Return to dashboard</Link>{" · "}<Link href="/contact" className="underline">Contact support</Link></p>
    <LegalLinks />
  </main>;
}
