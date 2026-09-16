import type { Metadata } from "next";
import Link from "next/link";
import { BusinessDetails } from "@/components/business-details";

export const metadata: Metadata = {
  title: "Contact & Business Information — GrantCashFlow",
  description: "Contact omar & associates LLC for GrantCashFlow product support, billing, cancellations, refunds, and privacy requests.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-heading text-4xl font-bold">Contact & business information</h1>
      <p className="my-6 leading-7">For help with your account, a billing question, a cancellation, or a privacy request, contact the GrantCashFlow team.</p>
      <BusinessDetails />
      <section className="mt-10 space-y-3 leading-7">
        <h2 className="text-xl font-semibold">Billing and account support</h2>
        <p>Include your account email, order reference if available, the charge date, and a description of the issue. Never send passwords, full card numbers, or card security codes.</p>
        <p>Refund requests are reviewed within 3 business days. See the <Link href="/refund" className="underline">refund and cancellation policy</Link> for eligibility and processing times.</p>
        <p>GrantCashFlow sells access to grant-writing software. Subscription payments purchase software access; they are not donations, grant application fees, or payments for a funding award. We do not issue grants, receive donations on your behalf, or submit applications for you.</p>
      </section>
    </article>
  );
}
