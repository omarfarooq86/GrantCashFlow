import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, MinusCircle, ArrowRight, Sparkles } from "lucide-react";

export const metadata = {
  title: "GrantCashFlow vs GrantCopilot — Which AI Grant Writing Tool is Better? (2026)",
  description:
    "Honest comparison of GrantCashFlow vs GrantCopilot. Features, pricing, AI quality, and which tool fits your nonprofit best.",
};

const rows = [
  { feature: "AI Proposal Writing", grantcashflow: "✅ Full draft from questionnaire", grantcopilot: "✅ Section-by-section (Compass AI)", winner: "tie" },
  { feature: "Grant Discovery", grantcashflow: "✅ Grants.gov (live) + foundation samples", grantcopilot: "✅ Grants.gov only", winner: "grantcashflow" },
  { feature: "Proposal Scoring", grantcashflow: "✅ Clarity, completeness, competitiveness scores", grantcopilot: "✅ NIH Peer Review simulation", winner: "grantcashflow" },
  { feature: "Deadline Calendar", grantcashflow: "✅ Overdue, upcoming, unscheduled", grantcopilot: "❌ Not available", winner: "grantcashflow" },
  { feature: "Document Vault", grantcashflow: "✅ Supported text documents; no PDF text extraction", grantcopilot: "❌ Not available", winner: "grantcashflow" },
  { feature: "Team Collaboration", grantcashflow: "❌ In-app invitations and comments not available", grantcopilot: "Check current vendor details", winner: "tie" },
  { feature: "Status Workflow", grantcashflow: "✅ Draft→Submitted→Won/Rejected", grantcopilot: "❌ Not available", winner: "grantcashflow" },
  { feature: "Public Demo", grantcashflow: "✅ Try AI without signing up", grantcopilot: "❌ Must create account", winner: "grantcashflow" },
  { feature: "Free Trial", grantcashflow: "✅ 14 days", grantcopilot: "⚠️ 7 days", winner: "grantcashflow" },
  { feature: "Pricing", grantcashflow: "$18/mo or $12/mo (yearly)", grantcopilot: "$24/mo (one plan)", winner: "grantcashflow" },
  { feature: "Agency Templates", grantcashflow: "⚠️ Generic questionnaire", grantcopilot: "✅ NIH, NSF, SBIR specific", winner: "grantcopilot" },
  { feature: "Content & Blog", grantcashflow: "⚠️ New (growing)", grantcopilot: "✅ 24 articles", winner: "grantcopilot" },
  { feature: "Video Demo", grantcashflow: "❌ Coming soon", grantcopilot: "✅ Available", winner: "grantcopilot" },
  { feature: "Documentation", grantcashflow: "✅ Available at /docs", grantcopilot: "✅ Full docs site", winner: "grantcopilot" },
];

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-violet-100 text-violet-800 px-3 py-1">2026 Comparison</Badge>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          GrantCashFlow vs GrantCopilot
        </h1>
        <p className="mt-4 text-lg text-foreground/50 max-w-xl mx-auto">
          An honest, detailed comparison of features, pricing, and value. Choose the right AI grant writing tool for your nonprofit.
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-6 sm:grid-cols-2 mb-12">
        <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 text-center">
          <Sparkles className="mx-auto mb-2 h-8 w-8 text-primary" />
          <p className="font-display text-2xl font-bold text-primary">GrantCashFlow</p>
          <p className="mt-1 text-sm text-foreground/50">Built for small nonprofits</p>
          <p className="mt-3 text-sm">$18/mo or $12/mo yearly • 14-day trial</p>
          <Link href="/register">
            <Button className="mt-4 w-full">Start Free Trial →</Button>
          </Link>
        </div>
        <div className="rounded-2xl border border-violet-200/30 bg-white/50 p-6 text-center">
          <p className="font-display text-2xl font-bold">GrantCopilot</p>
          <p className="mt-1 text-sm text-foreground/50">Built for researchers & nonprofits</p>
          <p className="mt-3 text-sm">$24/mo • 7-day trial</p>
          <a href="https://www.grantcopilot.ai" target="_blank" rel="noopener">
            <Button variant="outline" className="mt-4 w-full">Visit Site →</Button>
          </a>
        </div>
      </div>

      {/* Feature Table */}
      <div className="rounded-2xl border border-violet-200/30 bg-white/70 overflow-hidden max-w-full">
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="text-sm min-w-[500px] w-full">
            <thead>
              <tr className="border-b border-violet-200/30 bg-violet-50/30">
                <th className="text-left px-6 py-4 font-semibold">Feature</th>
                <th className="text-center px-6 py-4 font-semibold text-primary">GrantCashFlow</th>
                <th className="text-center px-6 py-4 font-semibold">GrantCopilot</th>
                <th className="text-center px-6 py-4 font-semibold text-xs">Winner</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-violet-200/10 last:border-0">
                  <td className="px-6 py-3.5 font-medium">{row.feature}</td>
                  <td className="px-6 py-3.5 text-center text-xs">{row.grantcashflow}</td>
                  <td className="px-6 py-3.5 text-center text-xs">{row.grantcopilot}</td>
                  <td className="px-6 py-3.5 text-center">
                    {row.winner === "grantcashflow" ? (
                      <Badge variant="default" className="text-xs bg-emerald-100 text-emerald-700">GrantCashFlow</Badge>
                    ) : row.winner === "grantcopilot" ? (
                      <Badge variant="outline" className="text-xs">GrantCopilot</Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs">Tie</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Verdict */}
      <div className="mt-12 rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-emerald-800">🏆 Our Verdict</h2>
        <p className="mt-3 text-emerald-700 max-w-lg mx-auto leading-relaxed">
          <strong>Choose GrantCashFlow if</strong> you&apos;re a small nonprofit that needs the complete workflow — finding grants, writing proposals, managing deadlines, and exporting drafts for review — all in one place. The 14-day trial and document AI features give you more value.
        </p>
        <p className="mt-3 text-emerald-700 max-w-lg mx-auto leading-relaxed">
          <strong>Choose GrantCopilot if</strong> you primarily write NIH, NSF, or SBIR research grants and need specialized agency-specific templates. Their one-plan pricing is simpler if you don&apos;t need collaboration or tracking features.
        </p>
      </div>

      <div className="mt-8 text-center">
        <Link href="/register">
          <Button size="lg" className="h-12 px-8 shadow-lg shadow-primary/20">
            Try GrantCashFlow Free for 14 Days
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
