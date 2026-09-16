import { BusinessDetails } from "@/components/business-details";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About GrantCashFlow — Our Mission & Story",
  description:
    "GrantCashFlow was built to make professional grant writing accessible to every small nonprofit. Learn about our mission, team, and why we're different.",
  alternates: {
    canonical: "https://www.grantcashflow.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-violet-100 text-violet-800 px-3 py-1">Our Story</Badge>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          About GrantCashFlow
        </h1>
        <p className="mt-4 text-lg text-foreground/50 max-w-xl mx-auto">
          We believe every nonprofit deserves access to professional grant writing — regardless of budget or team size.
        </p>
      </div>

      <section className="mb-10"><BusinessDetails /><p className="mt-4 leading-7">We sell software subscriptions for preparing and managing grant applications. We do not provide grants, collect donations, or guarantee funding. Customers review and submit their own applications.</p></section>
      {/* Mission */}
      <div className="rounded-2xl border border-violet-200/30 bg-white p-8 mb-8">
        <h2 className="font-display text-2xl font-bold mb-4">Our Mission</h2>
        <p className="text-foreground/70 leading-relaxed">
          GrantCashFlow was founded to level the playing field for small nonprofits. While large organizations
          have dedicated grant writers and six-figure fundraising budgets, the 1.5 million+ small nonprofits
          in the US are left piecing together grant applications in Word, Excel, and Gmail — spending 20-40
          hours per application.
        </p>
        <p className="mt-4 text-foreground/70 leading-relaxed">
          We built GrantCashFlow to do for grant writing what TurboTax did for tax filing: turn a painful,
          complex, expert-required process into something any nonprofit professional can handle confidently
          with AI assistance.
        </p>
      </div>

      {/* Why We Exist */}
      <div className="rounded-2xl border border-violet-200/30 bg-white p-8 mb-8">
        <h2 className="font-display text-2xl font-bold mb-4">Why GrantCashFlow Exists</h2>
        <div className="grid gap-6 sm:grid-cols-2 mt-6">
          <div>
            <h3 className="font-semibold text-red-700 mb-2">The Problem</h3>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>• 85% of nonprofits have under 10 employees</li>
              <li>• Professional grant writers cost $50-$150/hour</li>
              <li>• Small nonprofits lose to larger orgs with dedicated staff</li>
              <li>• The process is fragmented across multiple tools</li>
              <li>• Missed deadlines mean lost funding</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-emerald-700 mb-2">Our Solution</h3>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>• AI finds grants matched to your nonprofit</li>
              <li>• AI writes complete first drafts in minutes</li>
              <li>• One platform for the entire grant lifecycle</li>
              <li>• Affordable pricing: $18/month or $12/month yearly</li>
              <li>• 14-day free trial — no credit card pressure</li>
            </ul>
          </div>
        </div>
      </div>

      {/* What Makes Us Different */}
      <div className="rounded-2xl border border-violet-200/30 bg-white p-8 mb-8">
        <h2 className="font-display text-2xl font-bold mb-4">What Makes Us Different</h2>
        <div className="space-y-4 mt-6">
          {[
            {
              title: "Built for small nonprofits, not enterprise",
              desc: "Every feature is designed for teams of 1-10 people. No bloated enterprise features you'll never use.",
            },
            {
              title: "Complete workflow, not just writing",
              desc: "Unlike tools that only help with drafting, GrantCashFlow covers discovery, writing, scoring, calendar management, document organization, and export.",
            },
            {
              title: "Transparent, affordable pricing",
              desc: "$18/month or $12/month yearly. No hidden fees, no per-seat pricing, no surprise price hikes. 14-day free trial on every plan.",
            },
            {
              title: "AI that learns from your organization",
              desc: "Our AI uses your organization profile, answers, and supported text documents to personalize drafts. PDF text extraction is not currently available.",
            },
          ].map((item) => (
            <div key={item.title} className="border-l-2 border-primary/30 pl-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-foreground/60 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact / CTA */}
      <div className="text-center rounded-2xl border-2 border-primary/20 bg-primary/5 p-10">
        <h2 className="font-display text-2xl font-bold mb-2">Want to learn more?</h2>
        <p className="text-foreground/60 mb-6">
          Try GrantCashFlow free for 14 days. No credit card required.
        </p>
        <Link href="/register">
          <Button size="lg" className="h-12 px-8 bg-gradient-to-r from-primary to-violet-600 shadow-lg shadow-primary/20">
            Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
