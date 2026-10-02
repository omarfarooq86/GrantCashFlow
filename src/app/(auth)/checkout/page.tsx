"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PurchaseInformation } from "@/components/purchase-information";
import { LegalLinks } from "@/components/legal-links";

export default function CheckoutPage() {
  const [accepted, setAccepted] = useState(false);
  const [opening, setOpening] = useState<"monthly" | "yearly" | null>(null);
  const [error, setError] = useState("");

  // The session is created server-side and we redirect to Stripe's own hosted
  // payment page, so no card details ever touch this app.
  async function openCheckout(plan: "monthly" | "yearly") {
    if (!accepted || opening) return;
    setOpening(plan);
    setError("");
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) throw new Error("Please sign in before choosing a subscription.");
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Could not open checkout. Please try again or contact support.");
      }
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not open checkout. Please try again or contact support.");
      setOpening(null);
    }
  }

  return <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
    <Link href="/" className="font-heading text-xl font-bold text-primary">GrantCashFlow</Link>
    <h1 className="mt-10 font-heading text-3xl font-bold">Choose a subscription</h1>
    <p className="mt-3 leading-7">Software provided by omar &amp; associates LLC. Review the price, taxes, payment provider, and first charge date at checkout before confirming your order.</p>
    <PurchaseInformation />
    <label className="my-8 flex items-start gap-3 text-sm leading-6"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0" checked={accepted} onChange={e => setAccepted(e.target.checked)} /><span>I agree to the <Link className="underline" href="/terms">Terms of Service</Link>, acknowledge the <Link className="underline" href="/privacy">Privacy Policy</Link> and <Link className="underline" href="/refund">Refund &amp; Cancellation Policy</Link>, and understand that a subscription renews until canceled. I will review the final charge and renewal details before authorizing payment.</span></label>
    <div className="grid gap-6 sm:grid-cols-2">
      <section className="rounded-xl border p-6"><h2 className="text-xl font-semibold">Monthly</h2><p className="my-4">USD $18 per month, plus applicable tax.</p><Button disabled={!accepted || opening !== null} onClick={() => openCheckout("monthly")}>{opening === "monthly" ? "Opening checkout…" : "Continue with Monthly"}</Button></section>
      <section className="rounded-xl border p-6"><h2 className="text-xl font-semibold">Yearly</h2><p className="my-4">USD $144 per year, plus applicable tax.</p><Button disabled={!accepted || opening !== null} onClick={() => openCheckout("yearly")}>{opening === "yearly" ? "Opening checkout…" : "Continue with Yearly"}</Button></section>
    </div>
    {error && <p role="alert" className="mt-6 rounded-lg border border-red-200 p-4 text-sm text-red-800">{error}</p>}
    <p className="my-8 text-sm"><Link href="/onboarding" className="underline">Set up your organization</Link>{" · "}<Link href="/dashboard" className="underline">Return to dashboard</Link>{" · "}<Link href="/contact" className="underline">Contact support</Link></p>
    <LegalLinks />
  </main>;
}
