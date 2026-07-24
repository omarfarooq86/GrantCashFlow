"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, TrendingUp, Eye, FileCheck, Target, Layout } from "lucide-react";
import { toast } from "sonner";

interface Score {
  overall: number;
  clarity: number;
  completeness: number;
  competitiveness: number;
  structure: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

interface ScoreCardProps {
  proposalId: string;
  content: string | null;
  grantTitle?: string;
}

export function ScoreCard({ proposalId, content, grantTitle }: ScoreCardProps) {
  const [score, setScore] = useState<Score | null>(null);
  const [isScoring, setIsScoring] = useState(false);

  const handleScore = async () => {
    if (!content) return;
    setIsScoring(true);
    try {
      const res = await fetch("/api/proposals/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, grantTitle }),
      });
      const data = await res.json();
      if (data.score) {
        setScore(data.score);
      } else {
        toast.error("Scoring failed. Try again.");
      }
    } catch {
      toast.error("Scoring failed. Check your connection.");
    } finally {
      setIsScoring(false);
    }
  };

  const scoreColor = (v: number) => {
    if (v >= 80) return "text-emerald-600";
    if (v >= 60) return "text-amber-600";
    return "text-red-500";
  };

  const scoreBg = (v: number) => {
    if (v >= 80) return "bg-emerald-500";
    if (v >= 60) return "bg-amber-500";
    return "bg-red-500";
  };

  const metrics = [
    { key: "clarity", label: "Clarity", icon: Eye },
    { key: "completeness", label: "Completeness", icon: FileCheck },
    { key: "competitiveness", label: "Competitiveness", icon: Target },
    { key: "structure", label: "Structure", icon: Layout },
  ] as const;

  if (!content) return null;

  return (
    <Card className="border-amber-200/30">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-base">
          <span className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Proposal Score
          </span>
          {!score && (
            <Button size="sm" onClick={handleScore} disabled={isScoring}>
              {isScoring ? (
                <><Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> Scoring...</>
              ) : (
                <><Sparkles className="mr-1.5 h-3.5 w-3.5" /> Score My Proposal</>
              )}
            </Button>
          )}
        </CardTitle>
      </CardHeader>

      {score && (
        <CardContent className="space-y-4">
          {/* Overall Score */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-amber-50/50">
            <div className="text-center">
              <p className={`text-3xl font-bold ${scoreColor(score.overall)}`}>{score.overall}</p>
              <p className="text-xs text-foreground/40">out of 100</p>
            </div>
            <div className="flex-1">
              <Progress value={score.overall} className={`h-2 ${scoreBg(score.overall)}`} />
            </div>
          </div>

          {/* Category Scores */}
          <div className="grid grid-cols-2 gap-3">
            {metrics.map(({ key, label, icon: Icon }) => (
              <div key={key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-foreground/60">
                    <Icon className="h-3 w-3" />
                    {label}
                  </span>
                  <span className={`font-semibold ${scoreColor(score[key])}`}>
                    {score[key]}/100
                  </span>
                </div>
                <Progress value={score[key]} className={`h-1.5 ${scoreBg(score[key])}`} />
              </div>
            ))}
          </div>

          {/* Feedback */}
          <p className="text-sm text-foreground/60 leading-relaxed">{score.feedback}</p>

          {/* Strengths & Improvements */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200/50 bg-emerald-50/30 p-3">
              <p className="text-xs font-semibold text-emerald-700 mb-2">💪 Strengths</p>
              <ul className="space-y-1">
                {score.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-emerald-700/80 flex gap-1.5">
                    <span>•</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-amber-200/50 bg-amber-50/30 p-3">
              <p className="text-xs font-semibold text-amber-700 mb-2">🔧 Improvements</p>
              <ul className="space-y-1">
                {score.improvements.map((s, i) => (
                  <li key={i} className="text-xs text-amber-700/80 flex gap-1.5">
                    <span>•</span> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
