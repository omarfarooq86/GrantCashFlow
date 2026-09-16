import Link from "next/link";

export function PurchaseInformation() {
  return (
    <aside aria-label="Subscription details" className="mx-auto mt-10 max-w-3xl space-y-3 rounded-xl border border-violet-200/40 bg-white/70 p-6 text-sm leading-7 text-foreground/75">
      <h2 className="font-semibold text-foreground">Before you subscribe</h2>
      <p>Prices are in USD: $18 billed monthly or $144 billed annually (equivalent to $12 per month). Applicable taxes and the final total are shown before you confirm payment.</p>
      <p>A 14-day trial is available without a payment card. It includes 10 AI drafts and 10 AI scores. An unpaid trial does not automatically become a paid subscription. If you separately authorize a subscription, it renews at the interval and price shown at checkout until you cancel.</p>
      <p>Both paid plans include 100 AI drafts and 100 AI scores per 30-day usage period. Annual payment does not increase these limits. This is browser-based software delivered through your account; no physical goods are shipped. AI output requires your review. Funding is not guaranteed.</p>
      <p>Cancel future renewals through Account Settings → Manage Billing, or email <a href="mailto:contact@grantcashflow.com" className="underline">contact@grantcashflow.com</a> before your next renewal. See our <Link href="/refund" className="underline">refund and cancellation policy</Link>, <Link href="/delivery" className="underline">delivery policy</Link>, <Link href="/terms" className="underline">terms</Link>, and <Link href="/privacy" className="underline">privacy policy</Link>.</p>
    </aside>
  );
}
