"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, ArrowRight, CheckCircle2 } from "lucide-react";

export function DemoPageClient() {
  const [step, setStep] = useState<"form" | "generating" | "result">("form");
  const [result, setResult] = useState("");
  const [form, setForm] = useState({ program_name: "", mission: "", population: "", funding_need: "" });
  const filled = Object.values(form).filter((v) => v.trim()).length;

  const handleGenerate = async () => {
    setStep("generating");
    try {
      const res = await fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.content) { setResult(data.content); setStep("result"); }
      else { alert(data.error || "Failed. Try again."); setStep("form"); }
    } catch { setStep("form"); }
  };

  const reset = () => { setStep("form"); setResult(""); setForm({ program_name: "", mission: "", population: "", funding_need: "" }); };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {step === "form" && (
        <>
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-slate-100 text-[#1E3A5F] px-3 py-1">Live Demo — No Signup</Badge>
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">See AI Grant Writing in Action</h1>
            <p className="mt-4 text-lg text-foreground/70">Fill 4 fields below and AI will draft a sample proposal excerpt in seconds.</p>
          </div>
          <Card className="border-slate-200/60 shadow-xl">
            <CardContent className="pt-8 space-y-5">
              <div className="space-y-2"><Label>Program Name *</Label><Input placeholder='e.g., "Youth Literacy Initiative"' value={form.program_name} onChange={(e) => setForm({ ...form, program_name: e.target.value })} /></div>
              <div className="space-y-2"><Label>Organization Mission *</Label><Textarea placeholder="e.g., Empowering underserved youth through education..." value={form.mission} onChange={(e) => setForm({ ...form, mission: e.target.value })} rows={2} /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Target Population</Label><Input placeholder='e.g., "At-risk youth ages 12-18"' value={form.population} onChange={(e) => setForm({ ...form, population: e.target.value })} /></div>
                <div className="space-y-2"><Label>Funding Needed For</Label><Input placeholder='e.g., "After-school tutoring"' value={form.funding_need} onChange={(e) => setForm({ ...form, funding_need: e.target.value })} /></div>
              </div>
              <Button size="lg" className="w-full h-12 text-base" disabled={filled < 2} onClick={handleGenerate}><Sparkles className="mr-2 h-4 w-4" />Generate Sample Proposal</Button>
              <p className="text-center text-xs text-foreground/30">No account needed. Your data is not stored.</p>
            </CardContent>
          </Card>
        </>
      )}

      {step === "generating" && (
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1E3A5F]/10"><Sparkles className="h-8 w-8 animate-pulse text-[#1E3A5F]" /></div>
            <h2 className="text-xl font-semibold">Writing your proposal...</h2>
            <p className="mt-2 text-foreground/70">AI is drafting a sample grant proposal excerpt.</p>
            <Loader2 className="mx-auto mt-6 h-6 w-6 animate-spin text-[#1E3A5F]" />
          </div>
        </div>
      )}

      {step === "result" && (
        <>
          <div className="text-center mb-10">
            <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-500" />
            <h2 className="font-heading text-3xl font-bold">Here&apos;s your sample</h2>
            <p className="mt-2 text-foreground/70">This is what AI-generated proposals look like in GrantCashFlow.</p>
          </div>
          <Card className="border-slate-200/60 shadow-xl mb-8">
            <CardContent className="pt-8">
              <div className="prose prose-sm max-w-none text-foreground/80 leading-relaxed whitespace-pre-line" dangerouslySetInnerHTML={{ __html: result.replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold mt-6 mb-3">$1</h2>').replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mt-6 mb-3">$1</h1>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n\n/g, '</p><p class="mb-3">').replace(/\n/g, '<br/>') }} />
            </CardContent>
          </Card>
          <div className="text-center space-y-4">
            <p className="text-lg text-foreground/70">Ready to write full proposals with your org&apos;s data?</p>
            <div className="flex justify-center gap-4">
              <Link href="/register"><Button size="lg" className="h-12 px-8 bg-primary shadow-lg shadow-[#1E3A5F]/20">Start Free 14-Day Trial <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Button size="lg" variant="outline" className="h-12 px-8" onClick={reset}>Try Another</Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
