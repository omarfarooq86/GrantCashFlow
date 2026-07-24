import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Calendar } from "lucide-react";

export const metadata = {
  title: "Grant Writing Blog — Tips, Guides & AI Insights | GrantCashFlow",
  description:
    "Expert grant writing tips, funding strategies, and AI insights for nonprofits. Learn how to find and win more grants.",
};

const posts = [
  {
    title: "Best AI Grant Writing Software in 2026 (Ranked & Compared)",
    excerpt:
      "We compared the top AI grant writing tools — including GrantCopilot, Instrumentl, and Grantable — on features, pricing, and value for nonprofits. See which tools are worth your budget.",
    date: "July 23, 2026",
    category: "Comparison",
    slug: "best-ai-grant-writing-software-2026",
  },
  {
    title: "How to Write a Grant Proposal: Complete 2026 Guide",
    excerpt:
      "A step-by-step guide to writing winning grant proposals. Covering executive summaries, needs statements, budgets, and evaluation plans — with free templates.",
    date: "July 22, 2026",
    category: "Guide",
    slug: "how-to-write-grant-proposal-2026",
  },
  {
    title: "Grants for Small Nonprofits: Where to Find Funding in 2026",
    excerpt:
      "Discover the best funding sources for small nonprofits — from federal grants to foundation databases. Includes free and low-cost options for organizations under $500K budget.",
    date: "July 21, 2026",
    category: "Funding",
    slug: "grants-for-small-nonprofits-2026",
  },
  {
    title: "GrantCashFlow vs GrantCopilot: Which AI Grant Writing Tool is Better?",
    excerpt:
      "An honest head-to-head comparison of features, pricing, AI quality, and target audience. Which tool should your nonprofit choose?",
    date: "July 23, 2026",
    category: "Comparison",
    slug: "/compare",
    href: "/compare",
  },
  {
    title: "AI Grant Writing: How AI Is Changing Nonprofit Fundraising",
    excerpt:
      "Artificial intelligence is transforming how nonprofits find and apply for grants. Learn what AI can (and can't) do for your fundraising strategy in 2026.",
    date: "July 20, 2026",
    category: "AI",
    slug: "ai-grant-writing-nonprofit-fundraising-2026",
  },
];

const catColors: Record<string, "default" | "secondary" | "outline"> = {
  Comparison: "default",
  Guide: "secondary",
  Funding: "outline",
  AI: "default",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-violet-100 text-violet-800 px-3 py-1">Grant Writing Blog</Badge>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Grant Writing Insights
        </h1>
        <p className="mt-4 text-lg text-foreground/50 max-w-xl mx-auto">
          Expert tips, guides, and strategies to help your nonprofit find and win more funding.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.slug} href={post.href || `/blog/${post.slug}`}>
            <Card className="h-full border-violet-200/30 hover:border-primary/20 hover:shadow-lg transition-all cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant={catColors[post.category] || "secondary"} className="text-xs">
                    {post.category}
                  </Badge>
                  <span className="text-xs text-foreground/30 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </span>
                </div>
                <h2 className="font-display text-lg font-semibold leading-snug group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-foreground/50 leading-relaxed">{post.excerpt}</p>
                <p className="mt-4 text-sm font-medium text-primary flex items-center gap-1">
                  Read more <ArrowRight className="h-3.5 w-3.5" />
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-foreground/40 text-sm mb-4">More articles coming soon. Subscribe for updates.</p>
        <Link href="/register">
          <Button variant="outline">Get Grant Writing Tips →</Button>
        </Link>
      </div>
    </div>
  );
}
