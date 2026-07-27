import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Grant Writing Tools & Resources for Nonprofits (2026)",
  description:
    "The best free grant writing tools, databases, and templates for small nonprofits. Find grants, write better proposals, and manage deadlines — all with free tools.",
  alternates: {
    canonical: "https://www.grantcashflow.com/free-grant-writing-tools",
  },
};

const tools = [
  {
    name: "Grants.gov",
    url: "https://grants.gov",
    category: "Grant Discovery",
    description:
      "The official source for all federal grant opportunities. Search thousands of active grants, filter by eligibility and category, and set up email alerts. 100% free.",
    type: "Free",
  },
  {
    name: "Candid Foundation Directory (Free Tier)",
    url: "https://candid.org",
    category: "Grant Discovery",
    description:
      "The most comprehensive database of U.S. foundations. The free tier gives basic search access. Earn the Gold Seal of Transparency for upgraded access.",
    type: "Free",
  },
  {
    name: "Grantmakers.io",
    url: "https://grantmakers.io",
    category: "Grant Discovery",
    description:
      "Open-source foundation data built from IRS 990 filings. Search by foundation name, location, or assets. Completely free with no registration required.",
    type: "Free",
  },
  {
    name: "Grants.gov Workspace",
    url: "https://grants.gov",
    category: "Application Management",
    description:
      "Apply for federal grants directly through the Grants.gov Workspace. Create, manage, and submit applications with your team. Free for all applicants.",
    type: "Free",
  },
  {
    name: "Google Docs + Templates",
    url: "https://docs.google.com",
    category: "Writing",
    description:
      "Free word processor with collaboration. Create grant proposal templates, share with reviewers, and track changes. Works great as a basic grant writing tool.",
    type: "Free",
  },
  {
    name: "Google Sheets",
    url: "https://sheets.google.com",
    category: "Tracking",
    description:
      "Create a free grant deadline tracker with conditional formatting for overdue items, upcoming deadlines, and submission status. Shareable with your team.",
    type: "Free",
  },
  {
    name: "Google Calendar",
    url: "https://calendar.google.com",
    category: "Deadlines",
    description:
      "Set up a shared grant calendar with deadlines, reminder alerts, and recurring events for annual grant cycles. Free with any Google account.",
    type: "Free",
  },
  {
    name: "IRS Tax Exempt Organization Search",
    url: "https://apps.irs.gov/app/eos/",
    category: "Compliance",
    description:
      "Verify your nonprofit's 501(c)(3) status, check your organization's standing, and download determination letters. Essential for grant eligibility verification.",
    type: "Free",
  },
  {
    name: "GrantChat (Free Tier)",
    url: "https://grantchat.io",
    category: "AI Writing",
    description:
      "AI-powered grant writing assistant with a limited free tier. Good for drafting specific sections like needs statements and program descriptions.",
    type: "Freemium",
  },
  {
    name: "Sample Grant Proposal Library (NP Guides)",
    url: "https://www.npguides.org",
    category: "Templates",
    description:
      "Free sample grant proposals, cover letters, and budgets from real nonprofit applications. Study successful proposals to improve your own writing.",
    type: "Free",
  },
];

export default function FreeToolsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-violet-100 text-violet-800 px-3 py-1">Free Resources</Badge>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Free Grant Writing Tools & Resources
        </h1>
        <p className="mt-4 text-lg text-foreground/50 max-w-xl mx-auto">
          Everything you need to find, write, and manage grants — without spending a dime. Curated for small nonprofits.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {["All", "Grant Discovery", "Writing", "Tracking", "Deadlines", "AI Writing", "Templates", "Compliance"].map(
          (cat) => (
            <Badge key={cat} variant="outline" className="px-3 py-1.5 text-sm">
              {cat}
            </Badge>
          )
        )}
      </div>

      {/* Tools grid */}
      <div className="grid gap-5 sm:grid-cols-2 mb-16">
        {tools.map((tool) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-violet-200/30 bg-white p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary" className="text-xs">
                {tool.category}
              </Badge>
              <Badge className="text-xs bg-emerald-100 text-emerald-700">
                {tool.type}
              </Badge>
            </div>
            <h3 className="font-display text-lg font-semibold group-hover:text-primary transition-colors flex items-center gap-1.5">
              {tool.name}
              <ExternalLink className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="mt-2 text-sm text-foreground/60 leading-relaxed">{tool.description}</p>
          </a>
        ))}
      </div>

      {/* Upsell CTA */}
      <div className="text-center rounded-2xl border-2 border-primary/20 bg-gradient-to-b from-primary/5 to-violet-50/30 p-10">
        <Badge className="mb-4 bg-primary/10 text-primary px-3 py-1">All-in-One Solution</Badge>
        <h2 className="font-display text-2xl font-bold mb-2">
          Ready to combine all these tools into one?
        </h2>
        <p className="text-foreground/60 mb-6 max-w-lg mx-auto">
          GrantCashFlow replaces 8+ free tools with one AI-powered platform. Find grants, write proposals with AI, track deadlines, and collaborate with your team — starting at $18/month.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/register">
            <Button size="lg" className="h-12 px-8 bg-gradient-to-r from-primary to-violet-600 shadow-lg shadow-primary/20">
              Start Free 14-Day Trial <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/demo">
            <Button size="lg" variant="outline" className="h-12 px-8">
              Try Live Demo
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
