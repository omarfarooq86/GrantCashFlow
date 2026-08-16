import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

export const metadata = {
  title: "AI Grant Writing for Nonprofits — GrantCashFlow",
  description:
    "The only AI grant writing platform built specifically for small nonprofits. Find grants, write proposals with AI, manage deadlines, and collaborate with your team.",
};

export default function NonprofitsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-slate-100 text-[#1E3A5F] px-3 py-1">For Nonprofits</Badge>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          AI Grant Writing for Nonprofits
        </h1>
        <p className="mt-4 text-lg text-foreground/50 max-w-xl mx-auto">
          Stop spending 40 hours per application. GrantCashFlow helps small nonprofits find, write, and track grants — all in one place.
        </p>
        <Link href="/register">
          <Button size="lg" className="mt-6 h-12 px-8 shadow-lg shadow-[#1E3A5F]/20">
            Start Free 14-Day Trial <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Pain Points */}
      <div className="grid gap-6 sm:grid-cols-2 mb-16">
        <div className="rounded-2xl border border-slate-200/60 bg-slate-50 p-6">
          <h3 className="font-semibold text-[#1E3A5F] mb-3">❌ Without GrantCashFlow</h3>
          <ul className="space-y-2 text-sm text-slate-600/80">
            <li>• 20-40 hours per grant application</li>
            <li>• Missed deadlines and rushed submissions</li>
            <li>• Scattered documents across email and folders</li>
            <li>• No way to track application status</li>
            <li>• Can&apos;t afford professional grant writers</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-emerald-200/50 bg-emerald-50/30 p-6">
          <h3 className="font-semibold text-emerald-800 mb-3">✅ With GrantCashFlow</h3>
          <ul className="space-y-2 text-sm text-emerald-700/80">
            <li>• AI drafts a proposal in under 2 minutes</li>
            <li>• Calendar with automatic deadline reminders</li>
            <li>• All documents organized in one vault</li>
            <li>• Track every proposal from draft to award</li>
            <li>• Professional-quality proposals on a small budget</li>
          </ul>
        </div>
      </div>

      {/* How It Helps */}
      <h2 className="font-display text-3xl font-bold text-center mb-8">Built for Your Workflow</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-16">
        {[
          { title: "Find Grants", desc: "Search thousands of federal grants. AI matches opportunities to your mission and budget." },
          { title: "Write Faster", desc: "Answer 10 questions and AI drafts a complete proposal. Edit and refine in our editor." },
          { title: "Never Miss Deadlines", desc: "Visual calendar with color-coded urgency. Email reminders before every due date." },
          { title: "Store Everything", desc: "Upload 501(c)(3) letters, 990s, past proposals. AI reuses them in every new draft." },
          { title: "Collaborate", desc: "Invite board members and volunteers to review. Comment, suggest, and approve in one place." },
          { title: "Track Results", desc: "Know your win rate. Track every grant from draft to submitted to awarded." },
        ].map((f) => (
          <div key={f.title} className="rounded-xl border border-slate-200/60 bg-white/70 p-5">
            <h3 className="font-semibold text-sm">{f.title}</h3>
            <p className="mt-1 text-xs text-foreground/50">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Testimonial */}
      <div className="rounded-2xl border border-slate-200/60 bg-white/70 p-8 text-center mb-12">
        <p className="text-lg text-foreground/60 italic max-w-lg mx-auto">
          &ldquo;We&apos;re a 2-person nonprofit. Before GrantCashFlow, grant writing was something we&apos;d put off because it took so long. Now we apply to 5-8 grants a month. We actually enjoy the process now.&rdquo;
        </p>
        <p className="mt-3 font-semibold">Aisha Patel</p>
        <p className="text-sm text-foreground/40">Co-Founder, STEM Futures Initiative</p>
      </div>

      <div className="text-center">
        <p className="text-lg text-foreground/60 mb-4">Ready to win more grants for your nonprofit?</p>
        <Link href="/register">
          <Button size="lg" className="h-12 px-8 bg-primary shadow-lg shadow-[#1E3A5F]/20">
            <Sparkles className="mr-2 h-4 w-4" />
            Start Free 14-Day Trial
          </Button>
        </Link>
      </div>
    </div>
  );
}
