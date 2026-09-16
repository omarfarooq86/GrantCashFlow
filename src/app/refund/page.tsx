import { BusinessDetails } from "@/components/business-details";
import { LegalLinks } from "@/components/legal-links";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "Refund Policy — GrantCashFlow",
  description: "Our cancellation and refund policy.",
  alternates: { canonical: "/refund" },
};

export default async function RefundPage() {
  const session = await auth();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-[#faf8f4]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Sparkles className="h-6 w-6 text-primary" /> GrantCashFlow
          </Link>
          <div className="flex items-center gap-3">
            {session ? <Link href="/dashboard"><Button>Dashboard</Button></Link> : <><Link href="/login"><Button variant="ghost">Sign In</Button></Link><Link href="/register"><Button>Start Free Trial</Button></Link></>}
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">Refund & Cancellation Policy</h1>
        <p className="mt-2 text-sm text-zinc-500">Last updated: September 15, 2026</p>

        <div className="mt-10 space-y-10 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
          <section>
            <h2 className="text-lg font-semibold text-zinc-900">1. Free Trial</h2>
            <p className="mt-3">
              A 14-day free trial is available without a payment card. No payment is collected for this trial, and it does not automatically become a paid subscription. If you choose to authorize a paid subscription, review its start date, renewal terms, and any trial offer at checkout before confirming.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">2. Subscription Billing</h2>
            <p className="mt-3">
              When you authorize a subscription, the Monthly plan costs USD $18 per month and the Yearly plan costs USD $144 per year, plus applicable taxes disclosed at checkout. Subscriptions renew at the start of each billing period until canceled. The payment provider and any applicable payment terms are identified at checkout and on your receipt.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">3. Cancellation</h2>
            <p className="mt-3">
              You may cancel your subscription at any time from Account Settings → Manage Billing or by emailing contact@grantcashflow.com before the next renewal. If the billing portal is unavailable, email us with your account email and request to stop renewal. Cancellation
              takes effect at the end of your current billing period — you will continue to have
              full access until that date. Except for the refund cases below, applicable payment-provider terms, or rights required by law, we do not offer prorated refunds for unused time. Canceling a subscription stops future renewal; requesting account deletion is a separate action.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">4. Refunds</h2>
            <p className="mt-3">
              Refunds are provided in the following cases:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>Accidental renewal:</strong> If you forgot to cancel and were charged within the last 7 days, contact us for a refund of your most recent payment.</li>
              <li><strong>Service unavailability:</strong> If GrantCashFlow is unavailable for more than 48 continuous hours due to our systems, you may request a prorated refund for the downtime period.</li>
              <li><strong>Non-delivery:</strong> If a successful payment does not result in access to the purchased service and we cannot resolve it, request a refund.</li>
              <li><strong>Duplicate charges:</strong> If you were charged twice for the same period, we will refund the duplicate charge.</li>
            </ul>
            <p className="mt-3">
              Refund requests are reviewed within 3 business days. Approved refunds are processed
              back to your original payment method within 5-10 business days.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">5. How to Request a Refund</h2>
            <p className="mt-3">
              Email us at{" "}
              <a href="mailto:contact@grantcashflow.com" className="text-primary underline">
                contact@grantcashflow.com
              </a>{" "}
              with your account email and the reason for your refund request. Include the date and
              amount of the charge and order reference if available. Do not include your password or full payment-card details. We respond within 3 business days.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">6. Pricing Changes</h2>
            <p className="mt-3">
              If we change our pricing, existing subscribers will be notified 30 days in advance
              and will continue at their current rate until the end of their billing period. You
              will never be charged a higher rate without notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">7. Your statutory rights</h2>
            <p className="mt-3">This policy does not limit mandatory rights under applicable consumer law, including any applicable withdrawal rights. If your order is processed by 2Checkout, its applicable shopper terms and refund policy also apply to that order; nothing here restricts rights it provides. You can contact the payment provider named on your receipt directly for order assistance.</p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-zinc-900">8. Contact</h2>
            <p className="mt-3">
              Questions about this policy? Contact us at{" "}
              <a href="mailto:contact@grantcashflow.com" className="text-primary underline">
                contact@grantcashflow.com
              </a>.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t px-4 py-10"><LegalLinks /><div className="mx-auto mt-8 max-w-3xl"><BusinessDetails /></div></footer>
    </div>
  );
}
