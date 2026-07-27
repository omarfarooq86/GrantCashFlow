import type { Metadata } from "next";
import { ScorePageClient } from "./score-client";

export const metadata: Metadata = {
  title: "Grant Readiness Quiz — Free Nonprofit Assessment | GrantCashFlow",
  description:
    "Answer 9 questions to see how ready your nonprofit is to win grants. Free, instant results with personalized recommendations.",
  alternates: {
    canonical: "https://www.grantcashflow.com/score",
  },
};

export default function ScorePage() {
  return <ScorePageClient />;
}
