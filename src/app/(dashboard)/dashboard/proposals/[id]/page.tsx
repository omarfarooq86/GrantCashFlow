"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreCard } from "@/components/proposals/score-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowLeft, Save, Send, Download, FileText, Calendar, DollarSign,
  Building2, Clock, Sparkles, ExternalLink, FileDown, RefreshCw, Loader2,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

interface Proposal {
  id: string;
  title: string;
  status: string;
  content: string | null;
  dueDate: string | null;
  submittedAt: string | null;
  createdAt: string;
  updatedAt: string;
  grant?: {
    title: string;
    funderName: string;
    amount: number;
    deadline: string;
    description: string;
  } | null;
}

export default function ProposalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch(`/api/proposals/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setProposal(data.proposal);
        setContent(data.proposal.content || "");
        setIsLoading(false);
      });
  }, [params.id]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await fetch(`/api/proposals/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      toast.success("Proposal saved!");
    } catch {
      toast.error("Failed to save");
    } finally {
      setIsSaving(false);
    }
  };

  const [regenerating, setRegenerating] = useState<string | null>(null);
  const handleRegenerate = async (sectionName: string, sectionPrompt: string, aliases: string[]) => {
    setRegenerating(sectionName);
    try {
      const fullContent = content;
      const res = await fetch(`/api/proposals/${params.id}/regenerate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sectionName, sectionPrompt, fullProposal: fullContent }),
      });
      const data = await res.json();
      if (data.content) {
        // Try each alias to find the heading
        let matched = false;
        let newContent = fullContent;
        for (const name of aliases) {
          const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          // Match "## Name" or "## 1. Name" or "### Name" followed by content until next heading or end
          const regex = new RegExp(`(#{2,3}\\s+(?:\\d+\\.\\s*)?${escaped}\\s*\\n)([\\s\\S]*?)(?=\\n#{2,3}\\s|$)`, "i");
          if (regex.test(newContent)) {
            // Strip heading from AI response if present
            let newText = data.content.replace(/^#{1,3}\s+.+?\n/, "").trim();
            newContent = newContent.replace(regex, `$1${newText}\n`);
            matched = true;
            break;
          }
        }
        if (matched) {
          setContent(newContent);
          await fetch(`/api/proposals/${params.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: newContent }),
          });
          toast.success(`${sectionName} regenerated!`);
        } else {
          toast.error(`Could not find section. Headings in document: ${fullContent.match(/^#{2,3}\s+.+$/gm)?.join(", ") || "none"}`);
        }
      } else {
        toast.error(data.error || "Regeneration failed");
      }
    } catch { toast.error("Regeneration failed"); }
    finally { setRegenerating(null); }
  };

  const sections = [
    { name: "Executive Summary", aliases: ["Executive Summary"], prompt: "Rewrite to be more compelling. One tight paragraph: hook, problem, solution, ask, impact." },
    { name: "Needs Statement", aliases: ["Needs Statement", "Problem Statement"], prompt: "Strengthen with specific data and urgency. Why now? Who is affected?" },
    { name: "Program Description", aliases: ["Program Description", "Project Description"], prompt: "Expand with SMART objectives, activities, timeline, and staffing." },
    { name: "Budget Narrative", aliases: ["Budget Narrative", "Budget", "Budget Justification"], prompt: "Detail personnel, supplies, indirect costs with clear justifications." },
    { name: "Impact & Evaluation", aliases: ["Impact & Evaluation", "Impact and Evaluation", "Evaluation", "Evaluation Plan"], prompt: "Add specific metrics, data collection, reporting frequency." },
    { name: "Sustainability", aliases: ["Sustainability", "Sustainability Plan", "Future Funding"], prompt: "How will this program continue after the grant? Diversified funding strategy." },
  ];

  const handleStatusChange = async (value: string | null) => {
    if (!value) return;
    const status = value;
    try {
      const res = await fetch(`/api/proposals/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      setProposal(data.proposal);
      toast.success(`Status updated to "${status.replace("_", " ")}"`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  const statusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      draft: "secondary",
      in_review: "default",
      submitted: "default",
      won: "default",
      rejected: "destructive",
      withdrawn: "outline",
    };
    return <Badge variant={variants[status] || "secondary"}>{status.replace("_", " ")}</Badge>;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
        <Skeleton className="h-[500px] w-full rounded-xl" />
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-xl font-semibold">Proposal not found</h2>
        <a href="/dashboard/proposals">
          <Button className="mt-4" variant="outline">
            Back to Proposals
          </Button>
        </a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <a href="/dashboard/proposals">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </a>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{proposal.title}</h1>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
            {statusBadge(proposal.status)}
            <span>Created {formatDate(proposal.createdAt)}</span>
            {proposal.dueDate && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                Due {formatDate(proposal.dueDate)}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Select value={proposal.status} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="in_review">In Review</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="won">Won</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      {/* Grant Info (if linked) */}
      {proposal.grant && (
        <Card>
          <CardContent className="flex flex-wrap items-center gap-4 pt-6 sm:flex-row">
            <div className="flex items-center gap-1 text-sm">
              <Building2 className="h-4 w-4 text-zinc-400" />
              <span className="font-medium">{proposal.grant.funderName}</span>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <DollarSign className="h-4 w-4 text-zinc-400" />
              ${proposal.grant.amount?.toLocaleString()}
            </div>
            {proposal.grant.deadline && (
              <div className="flex items-center gap-1 text-sm">
                <Clock className="h-4 w-4 text-zinc-400" />
                Deadline: {formatDate(proposal.grant.deadline)}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Editor */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5" />
            Proposal Content
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!content ? (
            <div className="py-16 text-center">
              <Sparkles className="mx-auto mb-3 h-8 w-8 text-zinc-300" />
              <p className="text-sm text-zinc-500">
                No content yet. Go back and generate an AI draft, or paste content below.
              </p>
            </div>
          ) : (
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[500px] font-mono text-sm leading-relaxed"
              placeholder="Paste or edit your proposal content here..."
            />
          )}
        </CardContent>
      </Card>

      {/* Section Regeneration */}
      {content && (
        <Card className="border-violet-200/20">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <RefreshCw className="h-5 w-5 text-primary" />
              Regenerate Individual Sections
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((s) => (
                <Button
                  key={s.name}
                  variant="outline"
                  size="sm"
                  className="justify-start text-xs h-auto py-2 px-3"
                  disabled={regenerating === s.name}
                  onClick={() => handleRegenerate(s.name, s.prompt, s.aliases)}
                >
                  {regenerating === s.name ? (
                    <><Loader2 className="mr-1.5 h-3 w-3 animate-spin" /> Regenerating...</>
                  ) : (
                    <><RefreshCw className="mr-1.5 h-3 w-3" /> {s.name}</>
                  )}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Score Card */}
      <ScoreCard
        proposalId={proposal.id}
        content={content}
        grantTitle={proposal.grant?.title}
      />

      {/* Actions */}
      <div className="flex justify-between flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() => {
            if (!content) return;
            const html = `<!DOCTYPE html><html><head><title>${proposal.title}</title>
              <style>body{font-family:Georgia,serif;max-width:700px;margin:40px auto;padding:20px;line-height:1.8;color:#1a1a1a}
              h1{font-size:24px;margin-bottom:8px}.meta{color:#666;font-size:14px;margin-bottom:30px;padding-bottom:15px;border-bottom:1px solid #ddd}
              h2{font-size:18px;margin-top:28px}h3{font-size:16px}p{margin:12px 0}
              @media print{body{margin:0;padding:0}}</style></head><body>
              <h1>${proposal.title}</h1><div class="meta">GrantCashFlow AI — ${new Date().toLocaleDateString()}</div>
              ${content.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n\n/g,"</p><p>").replace(/\n/g,"<br>").replace(/^## (.+)$/gm,"<h2>$1</h2>").replace(/^### (.+)$/gm,"<h3>$1</h3>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/^- (.+)$/gm,"<li>$1</li>")}
              </body></html>`;
            const blob = new Blob([html], { type: "text/html" });
            const url = URL.createObjectURL(blob);
            const w = window.open(url, "_blank");
            if (w) { w.onload = () => { w.print(); }; setTimeout(() => URL.revokeObjectURL(url), 60000); }
          }}
        >
          <Download className="mr-2 h-4 w-4" /> Export PDF
        </Button>
        <a href={`/api/proposals/${params.id}/export-docx`}>
          <Button variant="outline"><FileDown className="mr-2 h-4 w-4" /> Export DOCX</Button>
        </a>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSave} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button
            onClick={() => handleStatusChange("submitted")}
            disabled={proposal.status === "submitted"}
          >
            <Send className="mr-2 h-4 w-4" />
            Mark as Submitted
          </Button>
        </div>
      </div>

      {/* Submission Guide */}
      <Card className="border-amber-200/50 bg-amber-50/30">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-base">📋 How to Submit This Proposal</h3>
          <div className="mt-3 space-y-3 text-sm text-foreground/60">
            <p>
              GrantCashFlow generates and manages your proposals, but <strong>actual submission</strong> must
              be done through each funder&apos;s official portal. This is required by law — all grant
              applications need authorized signatures, official documents, and compliance certifications.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-amber-200/50 bg-white p-3">
                <p className="font-medium text-foreground">Step 1: Export</p>
                <p className="text-xs mt-0.5">Export your proposal as PDF using the button above. Review all sections carefully.</p>
              </div>
              <div className="rounded-xl border border-amber-200/50 bg-white p-3">
                <p className="font-medium text-foreground">Step 2: Gather Attachments</p>
                <p className="text-xs mt-0.5">Collect 501(c)(3) letter, budgets, board list, and any required forms.</p>
              </div>
              <div className="rounded-xl border border-amber-200/50 bg-white p-3">
                <p className="font-medium text-foreground">Step 3: Submit on Portal</p>
                <p className="text-xs mt-0.5">Go to the funder&apos;s website and upload your proposal and attachments.</p>
              </div>
              <div className="rounded-xl border border-amber-200/50 bg-white p-3">
                <p className="font-medium text-foreground">Step 4: Track in GrantCashFlow</p>
                <p className="text-xs mt-0.5">After submitting, click &quot;Mark as Submitted&quot; to track it here.</p>
              </div>
            </div>
            {proposal.grant && (
              <a
                href={`https://grants.gov/search-grants`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Search for &quot;{proposal.grant.title}&quot; on Grants.gov →
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
