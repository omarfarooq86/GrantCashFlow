import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { ArrowRight, Sparkles, CheckCircle2, Star } from "lucide-react";
import { AnimatedCounter } from "./animated-counter";
import { FAQList } from "./faq-list";
import { TrustedCarousel } from "./trusted-carousel";

export default async function LandingPage() {
  const session = await auth();

  const faqs = [
    { q: "How does the AI write proposals?", a: "Our AI uses your organization's profile, uploaded documents, and your answers to 10 simple questions to generate a complete, professional grant proposal draft. You review, edit, and refine before submitting." },
    { q: "Is there a free trial?", a: "Yes! 14-day free trial with no credit card required. You get 10 AI proposal drafts and 10 AI scores during your trial — enough to write several real applications." },
    { q: "Which grants can I find?", a: "We connect directly to Grants.gov for live federal grant listings. We also include curated foundation and corporate grant opportunities. You can search by keyword, category, and funder type." },
    { q: "Can my team collaborate?", a: "Yes! Invite board members and co-writers. They can review proposals, leave comments, and suggest edits — all inside GrantCashFlow." },
    { q: "Does GrantCashFlow submit proposals for me?", a: "No — and that's intentional. Every grant requires an authorized organizational representative to sign and submit through the funder's official portal. We help you write and track, but submission is done by you on Grants.gov or the foundation's website." },
    { q: "What's the difference between monthly and yearly?", a: "Monthly is $18/month billed monthly. Yearly is $12/month billed annually ($144/year). You save 33% with yearly billing. Both include all features." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 border-b border-purple-200/20 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight text-primary">GrantCashFlow</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-[15px] text-foreground/70">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            {session ? (
              <Link href="/dashboard"><Button>Dashboard</Button></Link>
            ) : (
              <>
                <Link href="/login"><Button variant="ghost">Sign In</Button></Link>
                <Link href="/register"><Button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">Start Free Trial</Button></Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pb-32 pt-24 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-4xl text-center">
            <Badge className="mb-8 bg-violet-100 text-violet-700 hover:bg-violet-100 text-sm px-4 py-1.5 rounded-full border-violet-200">✦ 14-Day Free Trial — No Credit Card Required</Badge>
            <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl leading-[1.05] text-balance">AI that writes<br /><span className="text-primary">winning grants</span></h1>
            <p className="mx-auto mt-8 max-w-xl text-[17px] leading-relaxed text-foreground/70 sm:text-lg">Find grants, generate complete proposals with AI, track deadlines — all in one place. Built for small nonprofits who need to do more with less.</p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/register"><Button size="lg" className="text-base h-12 px-8 bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">Start Free Trial <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/demo"><Button size="lg" variant="outline" className="text-base h-12 px-8"><Sparkles className="mr-2 h-4 w-4" /> Live Demo</Button></Link>
              <Link href="/score"><Button size="lg" variant="ghost" className="text-base h-12 px-6">Free Grant Readiness Quiz →</Button></Link>
            </div>
          </div>
        </section>

        {/* Trusted By Carousel */}
        <TrustedCarousel />

        {/* Honest Stats */}
        <section className="border-b border-violet-200/20 bg-violet-50/30 px-4 py-16">
          <div className="mx-auto max-w-4xl grid grid-cols-2 gap-8 sm:grid-cols-4 text-center">
            {[
              { n: 2400, label: "Federal Grants Available", suffix: "+" },
              { n: 2, label: "Minutes to Create a Draft" },
              { n: 14, label: "Day Free Trial" },
              { n: 18, label: "Dollars per Month", prefix: "$" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-3xl font-bold text-primary sm:text-4xl tabular-nums">
                  {stat.prefix || ""}<AnimatedCounter end={stat.n} />{stat.suffix || ""}
                </p>
                <p className="mt-1 text-sm text-foreground/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="px-4 py-28 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary/60">Everything You Need</p>
              <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">One platform, less stress</h2>
            </div>
            <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: "🔍", title: "AI Grant Discovery", desc: "Search thousands of federal grants live. Filter by category, funder, and amount." },
                { icon: "✍️", title: "AI Proposal Writer", desc: "Answer 10 questions. AI drafts a complete proposal using your org's documents and past wins." },
                { icon: "📊", title: "AI Proposal Scoring", desc: "Get scores on clarity, completeness, competitiveness, and structure with actionable feedback." },
                { icon: "📅", title: "Deadline Calendar", desc: "Overdue, upcoming, and unscheduled views. Color-coded urgency. Email reminders." },
                { icon: "📄", title: "Document Vault", desc: "Upload 501(c)(3), 990s, budgets. AI reads them and reuses info in every proposal." },
                { icon: "💰", title: "Budget Builder", desc: "Create grant budgets with auto-calculations. Available inside every proposal editor." },
                { icon: "👥", title: "Team Collaboration", desc: "Invite board members to review. Comment, suggest edits, approve — all in one place." },
                { icon: "📤", title: "Export to PDF", desc: "One-click professional PDF export. Print-ready for any submission portal." },
                { icon: "🪄", title: "Live Demo", desc: "Try AI grant writing without signing up. See a real proposal in seconds." },
              ].map((f) => (
                <div key={f.title} className="group rounded-2xl border border-purple-200/20 bg-white/80 p-7 transition-all hover:border-primary/20 hover:shadow-lg">
                  <div className="mb-4 text-3xl">{f.icon}</div>
                  <h3 className="font-heading text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-y border-violet-200/20 bg-violet-50/20 px-4 py-28">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary/60">How It Works</p>
              <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">Four steps to submitted</h2>
            </div>
            <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: "1", title: "Set Up Profile", desc: "Tell us about your nonprofit — mission, programs, budget. Upload key documents. 5 minutes." },
                { step: "2", title: "Discover Grants", desc: "AI matches you with grants from our live database. Filter by amount, deadline, category." },
                { step: "3", title: "AI Writes Draft", desc: "Answer 10 questions. AI generates a complete proposal using your org's data and past wins." },
                { step: "4", title: "Review & Submit", desc: "Polish in our editor, invite colleagues to review, export to PDF, and submit to the funder." },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-primary-foreground shadow-lg shadow-primary/20">{item.step}</div>
                  <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="px-4 py-28">
          <div className="mx-auto max-w-7xl">
            <div className="text-center"><h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">Trusted by nonprofits</h2></div>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { quote: "GrantCashFlow saved us 15+ hours per application. We won 3 grants in our first quarter — $85,000 we would have missed.", name: "Maria Gonzalez", role: "Executive Director, YouthBuild Chicago" },
                { quote: "As a volunteer grant writer, I was drowning. GrantCashFlow's AI gives me an 80% complete first draft. I submit twice as many proposals now.", name: "James Chen", role: "Grant Writer, Animal Rescue League" },
                { quote: "We're a 2-person nonprofit. Grant writing used to take weeks. Now we apply to 5-8 grants a month. We actually enjoy the process.", name: "Aisha Patel", role: "Co-Founder, STEM Futures Initiative" },
              ].map((t) => (
                <div key={t.name} className="rounded-2xl border border-violet-200/20 bg-white/80 p-8">
                  <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-violet-400 text-violet-400" />)}</div>
                  <blockquote className="text-sm leading-relaxed text-foreground/70">&ldquo;{t.quote}&rdquo;</blockquote>
                  <div className="mt-5 border-t border-violet-200/20 pt-4"><p className="font-semibold text-sm">{t.name}</p><p className="text-xs text-foreground/70">{t.role}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-y border-violet-200/20 bg-violet-50/20 px-4 py-28">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary/60">Pricing</p>
              <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">Simple, affordable</h2>
            </div>
            <div className="mt-16 grid gap-8 sm:grid-cols-2">
              <div className="rounded-2xl border border-violet-200/20 bg-white/80 p-8 text-center">
                <h3 className="font-heading text-xl font-semibold">Monthly</h3>
                <p className="mt-1 text-sm text-foreground/70">Flexible, cancel anytime</p>
                <div className="mt-5"><span className="font-heading text-6xl font-bold">$18</span><span className="text-foreground/70">/mo</span></div>
                <ul className="mt-8 space-y-3 text-left">
                  {["100 AI proposal drafts/month","100 AI scores/month","Advanced grant matching","Deadline calendar + alerts","Unlimited document storage","Budget builder","Team collaboration","Export to PDF","Email support"].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground/70"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />{f}</li>
                  ))}
                </ul>
                <Link href="/register"><Button className="mt-8 w-full h-11" variant="outline">Start Free Trial</Button></Link>
              </div>
              <div className="relative rounded-2xl border-2 border-primary ring-4 ring-primary/10 bg-white p-8 text-center scale-[1.03] shadow-2xl shadow-primary/10">
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground shadow-lg">Best Value</Badge>
                <h3 className="font-heading text-xl font-semibold">Yearly</h3>
                <p className="mt-1 text-sm text-foreground/70">$12/mo billed annually ($144/yr)</p>
                <div className="mt-5"><span className="font-heading text-6xl font-bold">$12</span><span className="text-foreground/70">/mo</span></div>
                <p className="mt-2 text-sm font-medium text-emerald-600">Save 33% — $72 per year</p>
                <ul className="mt-8 space-y-3 text-left">
                  {["150 AI proposal drafts/month","150 AI scores/month","Everything in Monthly","Priority support","Early access to new features"].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground/70"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />{f}</li>
                  ))}
                </ul>
                <Link href="/register"><Button className="mt-8 w-full h-11 bg-primary shadow-lg shadow-primary/20">Start Free Trial</Button></Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-4 py-28">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-16">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary/60">FAQ</p>
              <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl">Got questions?</h2>
            </div>
            <FAQList faqs={faqs} />
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-violet-200/20 bg-violet-50/20 px-4 py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">Ready to win more grants?</h2>
            <p className="mt-4 text-lg text-foreground/70">Start your 14-day free trial. No credit card required. Cancel anytime.</p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register"><Button size="lg" className="h-12 px-8 bg-primary shadow-xl shadow-primary/20 text-base">Start Free Trial <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/demo"><Button size="lg" variant="outline" className="h-12 px-8 text-base"><Sparkles className="mr-2 h-4 w-4" /> Live Demo</Button></Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-violet-200/20 bg-white/50 px-4 py-14">
          <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2.5 font-heading font-semibold text-primary">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary"><Sparkles className="h-3.5 w-3.5 text-primary-foreground" /></div>GrantCashFlow
            </div>
            <div className="flex gap-6 text-sm text-foreground/40">
              <Link href="/score" className="hover:text-foreground">Grant Readiness</Link>
              <Link href="/blog" className="hover:text-foreground">Blog</Link>
              <Link href="/docs" className="hover:text-foreground">Docs</Link>
              <Link href="/compare" className="hover:text-foreground">vs GrantCopilot</Link>
              <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
              <Link href="/terms" className="hover:text-foreground">Terms</Link>
            </div>
            <p className="text-sm text-foreground/30">&copy; {new Date().getFullYear()} GrantCashFlow.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
