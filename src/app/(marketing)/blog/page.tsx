import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader, GradientCard, SectionWrapper } from "@/components/page-shell";
import { ArrowRight, Calendar } from "lucide-react";

export const metadata = { title: "Grant Writing Blog — Tips, Guides & AI Insights | GrantCashFlow", description: "Expert grant writing tips, funding strategies, and AI insights for nonprofits." };

const posts = [
  { title: "Best AI Grant Writing Software in 2026 (Ranked & Compared)", excerpt: "We compared the top AI grant writing tools on features, pricing, and value for nonprofits.", date: "July 23, 2026", category: "Comparison", slug: "best-ai-grant-writing-software-2026" },
  { title: "How to Write a Grant Proposal: Complete 2026 Guide", excerpt: "A step-by-step guide to writing winning grant proposals with free templates.", date: "July 22, 2026", category: "Guide", slug: "how-to-write-grant-proposal-2026" },
  { title: "Grants for Small Nonprofits: Where to Find Funding in 2026", excerpt: "Discover the best funding sources for small nonprofits.", date: "July 21, 2026", category: "Funding", slug: "grants-for-small-nonprofits-2026" },
  { title: "GrantCashFlow vs GrantCopilot: Which AI Grant Writing Tool is Better?", excerpt: "Honest head-to-head comparison of features, pricing, AI quality.", date: "July 23, 2026", category: "Comparison", slug: "/compare", href: "/compare" },
  { title: "AI Grant Writing: How AI Is Changing Nonprofit Fundraising", excerpt: "Learn what AI can (and can't) do for your fundraising strategy in 2026.", date: "July 20, 2026", category: "AI", slug: "ai-grant-writing-nonprofit-fundraising-2026" },
];

const catColors: Record<string, "default" | "secondary" | "outline"> = { Comparison: "default", Guide: "secondary", Funding: "outline", AI: "default" };

export default function BlogPage() {
  return (
    <div className="bg-[#faf8f4]">
      <PageHeader badge="Grant Writing Blog" title="Grant Writing Insights" subtitle="Expert tips, guides, and strategies to help your nonprofit find and win more funding." />
      <SectionWrapper className="!pt-0">
        <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
          {posts.map((post, i) => (
            <Link key={post.slug} href={post.href || `/blog/${post.slug}`}>
              <GradientCard className={`h-full p-6 cursor-pointer hover:-translate-y-1 ${i === 0 ? "sm:col-span-2" : ""}`}>
                <div className="flex items-center gap-2 mb-3"><Badge variant={catColors[post.category] || "secondary"} className="text-xs">{post.category}</Badge><span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{post.date}</span></div>
                <h2 className="text-lg font-bold leading-snug group-hover:text-violet-600 transition-colors">{post.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                <p className="mt-4 text-sm font-medium text-violet-600 flex items-center gap-1">Read more <ArrowRight className="h-3.5 w-3.5" /></p>
              </GradientCard>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center"><p className="text-sm text-muted-foreground mb-4">More articles coming soon.</p><Link href="/register"><Button variant="outline" className="rounded-xl">Get Grant Writing Tips →</Button></Link></div>
      </SectionWrapper>
    </div>
  );
}