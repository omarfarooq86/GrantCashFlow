import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "Refund Policy — GrantCashFlow",
  description: "Our cancellation and refund policy.",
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
        <p className="mt-2 text-sm text-zinc-500">Last updated: July 25, 2026</p>

        <div className="mt-10 space-y-10 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
          <section>
            <h2 className="text-lg font-semibold text-zinc-900">1. Free Trial</h2>
            <p className="mt-3">
              All plans include a 14-day free trial. You will not be charged during the trial period.
              You may cancel anytime during the trial at no cost. Your card is authorized at signup
              but not charged until the trial ends.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">2. Subscription Billing</h2>
            <p className="mt-3">
              After your trial, your selected plan (Monthly at $18/mo or Yearly at $144/year) will
              auto-renew. You will be billed at the start of each billing period. All payments are
              processed securely by Paddle, our payment partner.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">3. Cancellation</h2>
            <p className="mt-3">
              You may cancel your subscription at any time from your Account Settings. Cancellation
              takes effect at the end of your current billing period — you will continue to have
              full access until that date. We do not offer partial-month refunds after a billing
              period has started.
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
              <li><strong>Duplicate charges:</strong> If you were charged twice for the same period, we'll refund the duplicate immediately.</li>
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
              <a href="mailto:refunds@grantcashflow.com" className="text-primary underline">
                refunds@grantcashflow.com
              </a>{" "}
              with your account email and the reason for your refund request. Include the date and
              amount of the charge if possible. We respond within 3 business days.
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
            <h2 className="text-lg font-semibold text-zinc-900">7. Contact</h2>
            <p className="mt-3">
              Questions about this policy? Contact us at{" "}
              <a href="mailto:refunds@grantcashflow.com" className="text-primary underline">
                refunds@grantcashflow.com
              </a>.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t bg-white/40 px-4 py-12">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-semibold"><Sparkles className="h-5 w-5 text-primary" /> GrantCashFlow</div>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href="/refund" className="hover:text-zinc-900">Refund Policy</Link>
            <Link href="/privacy" className="hover:text-zinc-900">Privacy</Link>
            <Link href="/terms" className="hover:text-zinc-900">Terms</Link>
          </div>
          <p className="text-sm text-zinc-400">&copy; {new Date().getFullYear()} GrantCashFlow.</p>
        </div>
      </footer>
    </div>
  );
}
