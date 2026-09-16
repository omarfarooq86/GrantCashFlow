import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Search, Calendar, Upload, Users, BarChart3, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Documentation — GrantCashFlow AI",
  description: "Learn how to use GrantCashFlow for grant discovery, AI proposal writing, deadline tracking, and proposal export.",
};

const sections = [
  {
    icon: Search,
    title: "Finding Grants",
    desc: "GrantCashFlow searches thousands of federal and foundation grants. Use the Discover Grants page to browse, filter by category and funder type, and save grants to your pipeline.",
    items: ["Browse all grants from the dashboard", "Filter by category (operating, program, capital)", "Filter by funder type (government, foundation, corporate)", "Save grants for later with the bookmark icon", "Click 'Start Proposal' on any grant to begin writing"],
  },
  {
    icon: FileText,
    title: "Writing Proposals with AI",
    desc: "Our AI generates complete grant proposals from your answers to a simple questionnaire. Review AI-generated content for accuracy before use.",
    items: ["Click 'New Proposal' or 'Start Proposal' on a grant", "Answer 10 questions about your program", "AI generates a draft; processing time varies", "Review, edit, and refine in the built-in editor", "Use 'Score My Proposal' to get AI feedback on quality"],
  },
  {
    icon: Upload,
    title: "Document Vault",
    desc: "Organize documents and supply supported text files for proposal context. PDF text extraction is not currently available.",
    items: ["Upload 501(c)(3) letter, Form 990, past proposals, budgets", "AI automatically references your docs in new proposals", "Document access is restricted to your organization", "Delete or replace documents anytime"],
  },
  {
    icon: Calendar,
    title: "Deadline Calendar",
    desc: "Track every grant deadline in one place. Proposals are automatically added when you create them.",
    items: ["View all proposals by due date", "Color-coded urgency badges (overdue, due soon, upcoming)", "Unscheduled proposals also appear for easy tracking", "Mark as 'Submitted' to remove from active calendar"],
  },
  {
    icon: Users,
    title: "Sharing for Review",
    desc: "Export your draft and share it with colleagues using your own communication tools.",
    items: ["Download DOCX or print to PDF", "Share the exported file for review", "Apply feedback in the proposal editor", "In-app invitations and comments are not currently included"],
  },
  {
    icon: MessageCircle,
    title: "Getting Help",
    desc: "We're here to support your grant writing journey.",
    items: ["Email support for all paid plans", "Contact contact@grantcashflow.com for billing and support", "Check our blog for grant writing tips and guides", "Try the free demo at /demo to see AI in action"],
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-violet-100 text-violet-800 px-3 py-1">Documentation</Badge>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          How to Use GrantCashFlow
        </h1>
        <p className="mt-4 text-lg text-foreground/50 max-w-xl mx-auto">
          Everything you need to know about finding grants, writing proposals with AI, and managing your pipeline.
        </p>
      </div>

      <div className="space-y-6">
        {sections.map((section) => (
          <Card key={section.title} className="border-violet-200/30">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <section.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{section.title}</h2>
                  <p className="mt-1 text-sm text-foreground/50">{section.desc}</p>
                  <ul className="mt-3 space-y-1">
                    {section.items.map((item, i) => (
                      <li key={i} className="text-sm text-foreground/60 flex gap-2">
                        <span className="text-primary font-bold">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 text-center">
        <h2 className="font-display text-xl font-bold">Ready to get started?</h2>
        <p className="mt-2 text-sm text-foreground/50">Try GrantCashFlow free for 14 days. Cancel anytime.</p>
        <div className="mt-4 flex justify-center gap-3">
          <Link href="/demo">
            <Badge className="cursor-pointer px-4 py-2 text-sm">Try Live Demo</Badge>
          </Link>
          <Link href="/register">
            <Badge className="cursor-pointer px-4 py-2 text-sm bg-primary text-primary-foreground">Start Free Trial</Badge>
          </Link>
        </div>
      </div>
    </div>
  );
}
