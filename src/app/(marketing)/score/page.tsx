"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, ArrowRight, CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";

const questions = [
  { id: "mission", label: "Do you have a clear, written mission statement?", weight: 10 },
  { id: "status", label: "Is your 501(c)(3) status active and in good standing?", weight: 15 },
  { id: "budget", label: "Do you have a current annual operating budget?", weight: 10 },
  { id: "staff", label: "Do you have at least one staff member who can manage grant reporting?", weight: 10 },
  { id: "track_record", label: "Has your organization been operating for at least 2 years?", weight: 10 },
  { id: "data", label: "Do you collect data on your program outcomes and impact?", weight: 15 },
  { id: "board", label: "Do you have an active board of directors?", weight: 10 },
  { id: "past_grants", label: "Have you successfully managed grant funds before?", weight: 10 },
  { id: "financials", label: "Are your financial statements (990) up to date and accurate?", weight: 10 },
];

export default function ScorePage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number | null>(null);

  const answered = Object.values(answers).filter((v) => v).length;
  const allAnswered = answered === questions.length;

  const calculateScore = () => {
    let total = 0;
    let max = 0;
    questions.forEach((q) => {
      const answer = answers[q.id];
      max += q.weight;
      if (answer === "yes") total += q.weight;
      else if (answer === "partially") total += q.weight * 0.5;
    });
    setScore(Math.round((total / max) * 100));
  };

  const scoreColor = (v: number) => {
    if (v >= 75) return "text-emerald-600";
    if (v >= 50) return "text-violet-600";
    return "text-red-500";
  };

  const scoreLabel = (v: number) => {
    if (v >= 75) return "Strong — You're well-positioned to apply for grants!";
    if (v >= 50) return "Moderate — A few areas to strengthen before applying.";
    return "Developing — Focus on building your foundation before pursuing large grants.";
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="text-center mb-10">
        <Badge className="mb-4 bg-violet-100 text-violet-800 px-3 py-1">Free Tool</Badge>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Grant Readiness Score
        </h1>
        <p className="mt-4 text-lg text-foreground/50">
          Answer 9 questions to see how ready your nonprofit is to win grants. Free, instant results.
        </p>
      </div>

      {score === null ? (
        <>
          <Card className="border-violet-200/30 shadow-xl mb-6">
            <CardContent className="pt-8 space-y-5">
              {questions.map((q) => (
                <div key={q.id} className="space-y-2">
                  <Label className="text-sm font-medium">
                    {q.label}
                    <span className="text-foreground/30 ml-1">({q.weight} pts)</span>
                  </Label>
                  <Select value={answers[q.id] || ""} onValueChange={(v) => setAnswers({ ...answers, [q.id]: v || "" })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">✅ Yes</SelectItem>
                      <SelectItem value="partially">⚠️ Partially</SelectItem>
                      <SelectItem value="no">❌ No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-foreground/40">{answered} of {questions.length} answered</p>
            <Button size="lg" onClick={calculateScore} disabled={!allAnswered} className="shadow-lg shadow-primary/20">
              <Sparkles className="mr-2 h-4 w-4" />
              Calculate My Score
            </Button>
          </div>
        </>
      ) : (
        <>
          <Card className="border-violet-200/30 shadow-xl mb-8 text-center">
            <CardContent className="pt-10 pb-8">
              <p className={`text-5xl font-bold ${scoreColor(score)}`}>{score}</p>
              <p className="text-sm text-foreground/40 mt-1">out of 100</p>
              <Progress value={score} className="mt-6 h-2.5" />
              <p className={`mt-4 font-semibold ${scoreColor(score)}`}>{scoreLabel(score)}</p>
              <div className="mt-4 rounded-xl border border-violet-200/30 bg-white/80 p-4 text-left">
                <p className="text-sm font-medium mb-1">🔧 What to improve:</p>
                <p className="text-xs text-foreground/60 leading-relaxed">
                  {score < 50
                    ? "Focus on building your foundation before pursuing large grants. Start by establishing a clear mission statement, getting your 501(c)(3) status in order, and collecting basic program data. Small local grants ($5K-$25K) are your best starting point."
                    : score < 75
                    ? "You have a solid base but need to strengthen a few areas. Prioritize improving your data collection systems, updating financial records, and building a track record with smaller grants before targeting major opportunities."
                    : "Your organization is well-positioned for grant success! Focus on maintaining your systems, building relationships with program officers, and scaling your grant pipeline. Consider pursuing multi-year grants and federal opportunities."}
                </p>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 text-left">
                {questions.map((q) => {
                  const a = answers[q.id];
                  return (
                    <div key={q.id} className="flex items-start gap-2 text-sm">
                      {a === "yes" ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      ) : a === "partially" ? (
                        <AlertCircle className="h-4 w-4 text-violet-500 mt-0.5 flex-shrink-0" />
                      ) : (
                        <HelpCircle className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />
                      )}
                      <span className="text-foreground/60">{q.label}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="text-center space-y-4">
            <p className="text-lg text-foreground/60">Want AI to help you write winning proposals?</p>
            <div className="flex justify-center gap-3">
              <Button size="lg" onClick={() => { setScore(null); setAnswers({}); }}>
                Retake Quiz
              </Button>
              <Link href="/register">
                <Button size="lg" className="bg-primary shadow-lg shadow-primary/20">
                  Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
