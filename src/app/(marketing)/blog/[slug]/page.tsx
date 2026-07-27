import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ArticleSchema, BreadcrumbSchema } from "@/components/seo/schema";

interface PostContent {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
}

const posts: Record<string, PostContent> = {
  "best-ai-grant-writing-software-2026": {
    title: "Best AI Grant Writing Software in 2026 (Ranked & Compared)",
    date: "July 23, 2026",
    category: "Comparison",
    excerpt:
      "We compared the top AI grant writing tools on features, pricing, and value for nonprofits. See which tools are worth your budget.",
    content: `The grant writing software landscape has changed dramatically in 2026. AI-powered tools can now find funding opportunities, draft complete proposal sections, check eligibility requirements, and manage deadlines — all in one place.

## How We Tested

We evaluated each tool on five criteria: AI writing quality, grant discovery capabilities, ease of use, pricing for small nonprofits, and management features (calendar, tracking, collaboration).

## The Rankings

### 1. GrantCashFlow — $18/month

GrantCashFlow is built specifically for small nonprofits. It covers the entire grant lifecycle: AI-powered discovery, full proposal generation from a simple questionnaire, deadline calendar, document vault that AI reads for personalization, and team collaboration. The complete workflow platform that small nonprofits actually need.

**Best for:** Small nonprofits (under $2M budget) that need the complete workflow from finding grants to tracking submissions.

**Standout features:** 14-day free trial, AI proposal scoring (clarity, completeness, competitiveness), public demo page (try without signing up), and document AI that learns from your past successful proposals.

### 2. GrantCopilot — $24/month

GrantCopilot is an established AI grant writing tool. It connects directly to Grants.gov for real-time federal opportunities and uses "Compass AI" for section-by-section proposal drafting. Their specialized templates for NIH, NSF, and SBIR grants are excellent for research institutions.

**Best for:** Researchers and academic institutions writing federal research grants.

**Weakness:** No grant management features — it's purely a writing tool. No calendar, no deadline tracking, no collaboration. For small nonprofits that need the full workflow, it falls short.

### 3. Instrumentl — $299-999/month

Instrumentl has the best grant discovery database in the industry. Their foundation and corporate funder data is unmatched. But their AI writing feature is an add-on at the $499/month tier, making it unaffordable for most small nonprofits.

**Best for:** Mid-size to large nonprofits with dedicated development teams.

**Weakness:** Massively expensive. AI writing is not included in lower tiers.

### 4. Grantable — $25-150/month

Grantable focuses on repurposing your past proposals. Upload previous work and it helps you adapt content for new applications. Chat-based AI interface is intuitive.

**Best for:** Organizations with a library of past proposals to leverage.

**Weakness:** Limited grant discovery. More of a writing assistant than a full platform.

## Our Recommendation

For most small nonprofits in 2026, the choice comes down to **GrantCashFlow vs GrantCopilot**. If you primarily write NIH/NSF research grants, go with GrantCopilot. If you need the complete workflow — finding grants, writing proposals, managing deadlines, and collaborating with your team — GrantCashFlow is the better value, especially with the 14-day trial and AI scoring included.`,
  },
  "how-to-write-grant-proposal-2026": {
    title: "How to Write a Grant Proposal: Complete 2026 Guide",
    date: "July 22, 2026",
    category: "Guide",
    excerpt:
      "A step-by-step guide to writing winning grant proposals. Covering executive summaries, needs statements, budgets, and evaluation plans.",
    content: `Writing a grant proposal doesn't have to be overwhelming. This guide walks through every section of a standard grant proposal, with tips for each part.

## 1. Executive Summary

The executive summary is the most important page of your proposal. Funders often decide whether to read further based on this section alone. It should:

- State your organization's name and mission in one sentence
- Describe the problem you're solving with specific data
- Summarize your proposed solution and expected outcomes
- State the funding amount requested
- Keep it to one page maximum

**Pro tip:** Write this section last, after you've completed everything else. You'll have a clearer picture of what to highlight.

## 2. Needs Statement

This section answers the question: "Why does this matter?" Use data, not emotion. Cite specific statistics about your target population and the problem you're addressing. Compare local data to national benchmarks. Show that you understand the root causes, not just the symptoms.

## 3. Program Description

Detail exactly what you'll do with the funding. Include:

- **Goals:** Broad, long-term outcomes (e.g., "Improve reading proficiency")
- **Objectives:** Specific, measurable targets (e.g., "80% of participants will improve by one grade level within 12 months")
- **Activities:** The specific actions, services, or programs you'll deliver
- **Timeline:** When each activity will happen

## 4. Budget Narrative

Explain how every dollar will be spent. Break down personnel costs, supplies, equipment, travel, and indirect costs. Be realistic — funders can spot inflated budgets. Include a justification for each major line item.

## 5. Evaluation Plan

How will you measure success? Describe your data collection methods (surveys, assessments, attendance records), who will analyze the data, and how often you'll report results. Funders want to see that you're committed to accountability.

## 6. Sustainability

How will the program continue after the grant ends? Describe your plan for diversified funding — other grants, earned revenue, individual donations, or institutional support. Funders don't want to fund a program that disappears when their money runs out.

## Quick Tips

- **Start early.** A good proposal takes 20-40 hours. Don't rush.
- **Follow the instructions.** If the funder asks for 12-point Times New Roman with 1-inch margins, do exactly that.
- **Have someone else review it.** Fresh eyes catch errors and unclear passages.
- **Use AI tools like GrantCashFlow** to generate a first draft, then customize it. AI saves 10-15 hours per proposal.

Ready to write? [Start your free 14-day trial of GrantCashFlow](/register) and let AI draft your first proposal in minutes.`,
  },
  "grants-for-small-nonprofits-2026": {
    title: "Grants for Small Nonprofits: Where to Find Funding in 2026",
    date: "July 21, 2026",
    category: "Funding",
    excerpt:
      "Discover the best funding sources for small nonprofits — from federal grants to foundation databases. Includes free and low-cost options.",
    content: `Small nonprofits (under $500K annual budget) face unique challenges in finding grant funding. Many grant databases are expensive, and larger organizations have dedicated grant writers. Here's where to look.

## Free Federal Grants: Grants.gov

Every federal grant opportunity is listed at [Grants.gov](https://grants.gov). The Simpler Grants portal makes searching easier than ever in 2026. Use keyword searches, filter by eligibility, and set up email alerts for new postings.

**Best for:** All nonprofits. Free. Most comprehensive federal database.

## Foundation Grants: Candid Foundation Directory

Candid (formerly Foundation Center) maintains the most comprehensive database of U.S. foundations. Their free tier gives basic access. The $219/month Premium plan adds detailed funder profiles and grant history.

**Tip:** Small nonprofits can earn free Premium access by achieving Candid's Gold Seal of Transparency.

## Corporate Grants

Companies like Walmart, Bank of America, and Google offer grant programs for nonprofits. These are often less competitive than federal grants and have simpler applications. Check corporate foundation websites directly.

## State and Local Grants

Your state's arts council, health department, and community development office all offer grants. These are often overlooked and less competitive than federal opportunities. Search "[your state] grant opportunities" to find them.

## Using AI to Find Grants

AI tools like [GrantCashFlow](/register) can search thousands of grants simultaneously and match them to your organization's profile. Instead of manually browsing multiple databases, AI surfaces the most relevant opportunities based on your mission, budget, and location.

## Free Grant Databases

- **Grants.gov** — All federal opportunities, free
- **Candid Free Tier** — Basic foundation search
- **Grantmakers.io** — Open-source, IRS 990-based foundation data
- **State government portals** — Check your state's official website

Start your search with the free options above, then consider a tool like GrantCashFlow to automate the discovery and writing process.`,
  },
  "ai-grant-writing-nonprofit-fundraising-2026": {
    title: "AI Grant Writing: How AI Is Changing Nonprofit Fundraising",
    date: "July 20, 2026",
    category: "AI",
    excerpt:
      "Artificial intelligence is transforming how nonprofits find and apply for grants. Learn what AI can (and can't) do for your fundraising strategy.",
    content: `Artificial intelligence is changing how nonprofits approach fundraising — and grant writing is no exception. In 2026, AI tools can dramatically speed up the most time-consuming parts of the grant process.

## What AI Can Do

AI excels at tasks that involve processing large amounts of information quickly:

- **Grant matching:** AI scans hundreds of funding opportunities and matches them to your nonprofit's mission, programs, and eligibility criteria — saving hours of manual searching.
- **First-draft writing:** AI generates complete proposal sections from your answers to simple questions about your program, budget, and goals. A process that used to take 20-40 hours can now start with an 80% complete draft in minutes.
- **Scoring and feedback:** AI evaluates your proposals for clarity, completeness, and competitiveness before you submit — catching gaps you might miss.
- **Document analysis:** AI reads your past proposals, 990 tax forms, and organizational documents to extract and reuse relevant information in every new application.

## What AI Cannot Do

AI is a powerful assistant, not a replacement for human judgment:

- **AI doesn't understand your community:** Only you know the specific needs of the people you serve. AI can draft a needs statement, but you must ground it in real experience.
- **AI can't build relationships with funders:** Grant writing is ultimately about trust. Funders want to know the people behind the proposal. AI can't attend meetings or make phone calls.
- **AI requires oversight:** AI-generated content needs human review. Facts must be verified, tone must be adjusted, and the final proposal must reflect your authentic voice.

## The Bottom Line

AI grant writing tools like GrantCashFlow are making professional-quality grant writing accessible to organizations that could never afford a dedicated grant writer. For small nonprofits, this technology levels the playing field — allowing 2-person teams to compete with well-funded organizations.

The key is using AI strategically: let it handle the heavy lifting of drafting and research, while your team focuses on strategy, relationships, and the human touch that ultimately wins grants.`,
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Post Not Found" };
  return { title: `${post.title} — GrantCashFlow Blog`, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) notFound();

  const slugs = Object.keys(posts);
  const currentIndex = slugs.indexOf(slug);
  const prev = currentIndex > 0 ? slugs[currentIndex - 1] : null;
  const next = currentIndex < slugs.length - 1 ? slugs[currentIndex + 1] : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <ArticleSchema
        title={post.title}
        description={post.excerpt}
        datePublished={post.date}
        url={`https://www.grantcashflow.com/blog/${slug}`}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.grantcashflow.com/" },
          { name: "Blog", url: "https://www.grantcashflow.com/blog" },
          { name: post.title, url: `https://www.grantcashflow.com/blog/${slug}` },
        ]}
      />
      <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-foreground/40 hover:text-foreground mb-8">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Blog
      </Link>

      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="text-xs">{post.category}</Badge>
        <span className="text-xs text-foreground/30 flex items-center gap-1">
          <Calendar className="h-3 w-3" /> {post.date}
        </span>
      </div>

      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl leading-tight">
        {post.title}
      </h1>
      <p className="mt-3 text-lg text-foreground/50">{post.excerpt}</p>

      <article className="mt-10 text-foreground/75 leading-relaxed space-y-5 text-[15px] whitespace-pre-line">
        {post.content.split("\n\n").map((para, i) => {
          if (para.startsWith("## ")) {
            return <h2 key={i} className="font-display text-xl font-bold text-foreground mt-10 mb-3">{para.replace("## ", "")}</h2>;
          }
          if (para.startsWith("### ")) {
            return <h3 key={i} className="font-semibold text-lg text-foreground mt-8 mb-2">{para.replace("### ", "")}</h3>;
          }
          if (para.startsWith("- ")) {
            return (
              <ul key={i} className="list-disc pl-6 space-y-1">
                {para.split("\n").filter(l => l.startsWith("- ")).map((li, j) => (
                  <li key={j}>{li.replace("- ", "").replace(/\*\*(.+?)\*\*/g, "$1")}</li>
                ))}
              </ul>
            );
          }
          if (para.startsWith("**Pro tip:**")) {
            return (
              <div key={i} className="rounded-xl border border-violet-200/50 bg-violet-50/40 p-4 text-sm">
                {para.replace(/\*\*(.+?)\*\*/g, "$1")}
              </div>
            );
          }
          return <p key={i}>{para.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, '$1')}</p>;
        })}
      </article>

      <div className="mt-16 pt-8 border-t border-violet-200/30 flex justify-between">
        {prev ? (
          <Link href={`/blog/${prev}`} className="text-sm text-foreground/50 hover:text-primary">
            ← {posts[prev].title.slice(0, 50)}...
          </Link>
        ) : <div />}
        {next && (
          <Link href={`/blog/${next}`} className="text-sm text-foreground/50 hover:text-primary text-right">
            {posts[next].title.slice(0, 50)}... →
          </Link>
        )}
      </div>

      <div className="mt-12 rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 text-center">
        <h3 className="font-display text-xl font-bold">Ready to win more grants?</h3>
        <p className="mt-2 text-sm text-foreground/50">AI-powered grant writing for small nonprofits. Start your 14-day free trial.</p>
        <Link href="/register">
          <Button className="mt-4">Start Free Trial →</Button>
        </Link>
      </div>
    </div>
  );
}
