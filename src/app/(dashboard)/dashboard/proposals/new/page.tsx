"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const QUESTIONS = [
  { key: "project_brief", label: "Project Brief — what is this project actually about? ★", placeholder: "Describe the project in 3-5 sentences: who is served, what happens, where, how many people, and the core problem being solved. The AI reads this before every section so your proposal is specific, not generic." },
  { key: "program_name", label: "What is the name of your program/project?", placeholder: "e.g., Youth Leadership Development Program" },
  { key: "problem_statement", label: "What problem does your program solve?", placeholder: "Describe the need in your community with any relevant data..." },
  { key: "target_population", label: "Who does your program serve?", placeholder: "e.g., 150 at-risk youth ages 14-18 in South Chicago" },
  { key: "program_description", label: "Describe your program activities in detail.", placeholder: "What happens, when, how often, and who delivers it?" },
  { key: "goals_objectives", label: "What are the specific goals and measurable objectives?", placeholder: "e.g., 80% of participants will improve reading scores by 1 grade level" },
  { key: "timeline", label: "What is the project timeline?", placeholder: "e.g., 12-month program starting January 2027" },
  { key: "staff_partners", label: "Key staff and partner organizations?", placeholder: "Who will run this program and who are your collaborators?" },
  { key: "budget_overview", label: "Budget overview — how will the funds be used?", placeholder: "e.g., $50K personnel, $30K materials, $20K evaluation" },
  { key: "evaluation_method", label: "How will you measure and report success?", placeholder: "e.g., pre/post surveys, attendance tracking, academic records" },
  { key: "sustainability_plan", label: "How will the program continue after grant funding?", placeholder: "e.g., diversified funding, earned revenue, institutional support" },
];

export default function NewProposalPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const grantId = searchParams.get("grantId");

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState<"questionnaire" | "generating" | "done">("questionnaire");

  const updateAnswer = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const filledCount = Object.values(answers).filter((v) => v.trim().length > 0).length;
  const progress = Math.round((filledCount / QUESTIONS.length) * 100);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setCurrentStep("generating");

    try {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          grantId: grantId || null,
          questionnaire: answers,
        }),
      });

      const data = await res.json();

      if (data.proposal) {
        setCurrentStep("done");
        toast.success("Proposal draft generated!");
        router.push(`/dashboard/proposals/${data.proposal.id}`);
      } else {
        throw new Error(data.error || "Generation failed");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to generate proposal";
      toast.error(message);
      setCurrentStep("questionnaire");
    } finally {
      setIsGenerating(false);
    }
  };

  if (currentStep === "generating") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#4c1d95]/10">
            <Sparkles className="h-8 w-8 animate-pulse text-primary" />
          </div>
          <h2 className="text-xl font-semibold">Generating Your Proposal</h2>
          <p className="mt-2 text-sm text-zinc-500">
            AI is drafting a complete grant proposal based on your answers...
          </p>
          <div className="mt-4 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <a href="/dashboard/proposals">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </a>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">New AI Proposal</h1>
          <p className="text-sm text-zinc-500">
            Answer the questions below and AI will draft a complete proposal.
          </p>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className="h-2 rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-medium text-zinc-500">
              {filledCount}/{QUESTIONS.length}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Questionnaire */}
      <div className="space-y-4">
        {QUESTIONS.map((q) => (
          <Card key={q.key}>
            <CardHeader>
              <Label className="text-base font-medium">{q.label}</Label>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder={q.placeholder}
                value={answers[q.key] || ""}
                onChange={(e) => updateAnswer(q.key, e.target.value)}
                rows={3}
                className="resize-none"
              />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Generate Button */}
      <div className="sticky bottom-4 rounded-xl border bg-white/95 p-4 shadow-lg backdrop-blur-sm dark:bg-zinc-950/95">
        <div className="flex items-center justify-between">
          <p className="text-sm text-zinc-500">
            {filledCount < 5
              ? "Answer at least 5 questions for the best results."
              : "Ready to generate your proposal!"}
          </p>
          <Button
            size="lg"
            onClick={handleGenerate}
            disabled={isGenerating || filledCount < 3}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Proposal
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
