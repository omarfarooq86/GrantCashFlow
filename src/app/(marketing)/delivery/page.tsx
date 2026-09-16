import type { Metadata } from "next";
import Link from "next/link";
import { POLICY_DATE } from "@/lib/business";

export const metadata: Metadata = {
  title: "Digital Delivery & Access — GrantCashFlow",
  description: "How GrantCashFlow software access is delivered, system requirements, and help with activation.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-16 leading-7 sm:px-6">
      <header><h1 className="font-heading text-4xl font-bold">Digital delivery & access</h1><p className="mt-3 text-sm text-foreground/60">Last updated: {POLICY_DATE}</p></header>
      <section><h2 className="text-xl font-semibold">What you receive</h2><p className="mt-3">GrantCashFlow is an online software subscription for grant discovery, AI-assisted drafting and scoring, deadline tracking, document organization, and proposal export. We deliver access through your account, not a physical shipment or a downloadable software license.</p></section>
      <section><h2 className="text-xl font-semibold">Activation and delivery timing</h2><p className="mt-3">Your free trial starts when you finish organization setup. Paid access is activated after successful checkout and confirmation from the payment provider, normally within a few minutes. Sign in with the account used for your purchase and open your dashboard. A checkout confirmation alone does not mean a payment has settled.</p><p className="mt-3">If your paid plan is not available after 30 minutes, email <a href="mailto:contact@grantcashflow.com" className="underline">contact@grantcashflow.com</a> with your account email and order reference. Please do not place another order to resolve an access problem. For non-delivery or service problems, see our <Link href="/refund" className="underline">refund policy</Link>.</p></section>
      <section><h2 className="text-xl font-semibold">System requirements and limits</h2><p className="mt-3">You need an internet connection, an email address, and a current browser with JavaScript and essential authentication cookies enabled. DOCX exports require a compatible document editor; PDF export uses your browser&apos;s print-to-PDF facility. AI processing uses supported text content; uploading a PDF does not currently make its contents readable by the AI.</p><p className="mt-3">Trial and paid usage limits are listed on the <Link href="/pricing" className="underline">pricing page</Link>. Grant listings, AI services, and other third-party services may be temporarily unavailable. Review funder requirements and all generated content yourself before submitting through the funder&apos;s official process.</p></section>
      <section><h2 className="text-xl font-semibold">Cancellation and access</h2><p className="mt-3">Canceling renewal keeps paid access available until the end of the paid billing period unless the purchase is refunded. Export documents you need before your access ends. Canceling billing does not itself delete your account; contact us separately for account or personal-data deletion.</p></section>
    </article>
  );
}
