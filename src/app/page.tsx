import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { auth } from "@/lib/auth";
import { ArrowRight, Sparkles, CheckCircle2, Star, ChevronDown, Search, PenTool, TrendingUp, Calendar, FileText, DollarSign, Users, Download, Play } from "lucide-react";
import { AnimatedCounter } from "./animated-counter";
import { FAQList } from "./faq-list";
import { TrustedCarousel } from "./trusted-carousel";
import { FAQSchema } from "@/components/seo/schema";

export default async function LandingPage() {
  const session = await auth();

  const faqs = [
    { q: "How does the AI write proposals?", a: "Our AI uses your organization's profile, uploaded documents, and your answers to 10 simple questions to generate a complete, professional grant proposal draft. You review, edit, and refine before submitting." },
    { q: "Is there a free trial?", a: "Yes! 14-day free trial. You get 10 AI proposal drafts and 10 AI scores during your trial — enough to write several real applications." },
    { q: "Which grants can I find?", a: "We connect directly to Grants.gov for live federal grant listings. We also include curated foundation and corporate grant opportunities." },
    { q: "Can my team collaborate?", a: "Yes! Invite board members and co-writers. They can review proposals, leave comments, and suggest edits — all inside GrantCashFlow." },
    { q: "Does GrantCashFlow submit proposals for me?", a: "No — and that's intentional. Every grant requires an authorized organizational representative to sign and submit through the funder's official portal. We help you write and track, but submission is done by you." },
    { q: "What's the difference between monthly and yearly?", a: "Monthly is $18/month. Yearly is $12/month billed annually ($144/year). Save 33% with yearly. Both include all features." },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#f8f7fc] via-white to-[#f8f7fc] overflow-x-hidden">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium focus:shadow-lg">Skip to content</a>
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-violet-100/50 bg-white/70 backdrop-blur-2xl supports-[backdrop-filter]:bg-white/50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-violet-500 shadow-md shadow-primary/20 transition-transform group-hover:scale-105">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight text-primary">GrantCashFlow</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-[15px] text-foreground/60">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            {session ? (
              <Link href="/dashboard"><Button className="bg-gradient-to-r from-primary to-violet-600 shadow-md shadow-primary/20">Dashboard</Button></Link>
            ) : (
              <>
                <Link href="/login"><Button variant="ghost">Sign In</Button></Link>
                <Link href="/register"><Button className="bg-gradient-to-r from-primary to-violet-600 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">Start Free Trial</Button></Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="overflow-x-hidden" id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pt-28 pb-36 sm:px-6 lg:px-8">
          {/* Background effects */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-20 right-[10%] max-w-full w-[500px] h-[500px] rounded-full bg-gradient-to-br from-violet-200/30 to-indigo-100/20 blur-3xl" />
            <div className="absolute bottom-10 left-[5%] max-w-full w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-indigo-200/20 to-violet-100/30 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full w-[800px] h-[300px] bg-gradient-to-r from-transparent via-violet-100/10 to-transparent blur-2xl" />
          </div>
          <div className="relative mx-auto max-w-4xl text-center">
            <Badge className="mb-8 bg-violet-100/80 text-violet-700 hover:bg-violet-100 text-sm px-5 py-2 rounded-full border-2 border-violet-200/50 shadow-sm backdrop-blur-sm">
              <Sparkles className="inline h-3.5 w-3.5 mr-1.5" />
              14-Day Free Trial — Cancel Anytime
            </Badge>
            <h1 className="font-heading text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-[5rem] leading-[1.05] text-balance">
              AI that writes
              <br />
              <span className="bg-gradient-to-r from-primary via-violet-500 to-indigo-600 bg-clip-text text-transparent">
                winning grants
              </span>
            </h1>
            <p className="mx-auto mt-8 max-w-xl text-[17px] leading-relaxed text-foreground/70 sm:text-lg">
              Find grants, generate complete proposals with AI, track deadlines — all in one place.
              Built for small nonprofits who need to do more with less.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/register">
                <Button size="lg" className="text-base h-12 px-8 bg-gradient-to-r from-primary to-violet-600 hover:from-primary/90 hover:to-violet-500 shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all">
                  Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="text-base h-12 px-8 border-2 hover:bg-violet-50/50">
                  <Sparkles className="mr-2 h-4 w-4" /> Live Demo
                </Button>
              </Link>
            </div>
            <p className="mt-8 text-sm text-foreground/50">
              <Link href="/score" className="underline underline-offset-2 hover:text-foreground transition-colors">Take our free grant readiness quiz →</Link>
            </p>
            <p className="mt-6 text-xs text-foreground/30">✦ AI grant writing built for small nonprofits</p>
          </div>
        </section>

        {/* Trusted By Carousel */}
        <TrustedCarousel />

        {/* Animated Stats */}
        <section className="border-b border-violet-100/50 bg-gradient-to-r from-violet-50/50 via-white to-violet-50/50 px-4 py-16">
          <div className="mx-auto max-w-4xl grid grid-cols-2 gap-8 sm:grid-cols-4 text-center">
            {[
              { n: 2400, label: "Active Grants Indexed", suffix: "+" },
              { n: 2, label: "Minutes to Create a Draft" },
              { n: 14, label: "Day Free Trial" },
              { n: 18, label: "Dollars per Month", prefix: "$" },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <p className="font-heading text-3xl font-bold text-primary sm:text-4xl tabular-nums group-hover:scale-105 transition-transform">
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
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/50">Everything You Need</p>
              <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">One platform, less stress</h2>
              <p className="mt-4 text-lg text-foreground/70 max-w-lg mx-auto">Every feature built for small nonprofits.</p>
            </div>
            <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Search, title: "AI Grant Discovery", desc: "Search thousands of federal grants live. Filter by category, funder, and amount." },
                { icon: PenTool, title: "AI Proposal Writer", desc: "Answer 10 questions. AI drafts a complete proposal using your org's documents." },
                { icon: TrendingUp, title: "AI Proposal Scoring", desc: "Get scores on clarity, completeness, and competitiveness with actionable feedback." },
                { icon: Calendar, title: "Deadline Calendar", desc: "Overdue, upcoming, and unscheduled views. Color-coded urgency. Email reminders." },
                { icon: FileText, title: "Document Vault", desc: "Upload 501(c)(3), 990s, budgets. AI reads them and reuses info in every proposal." },
                { icon: DollarSign, title: "Budget Builder", desc: "Create grant budgets with auto-calculations inside every proposal editor." },
                { icon: Users, title: "Team Collaboration", desc: "Invite board members to review. Comment, suggest edits, approve — all in one place." },
                { icon: Download, title: "Export to PDF + DOCX", desc: "One-click professional exports. Print-ready for any submission portal." },
                { icon: Play, title: "Live Demo", desc: "Try AI grant writing without signing up. See a real proposal in seconds." },
              ].map((f) => (
                <div key={f.title} className="group rounded-2xl border border-violet-100/50 bg-white p-7 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-0.5">
                  <div className="mb-5 text-primary/60 group-hover:text-primary group-hover:scale-110 transition-all duration-300">
                    <f.icon className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/60">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-y border-violet-100/50 bg-gradient-to-r from-violet-50/30 via-white to-violet-50/30 px-4 py-28">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/50">How It Works</p>
              <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Four steps to submitted</h2>
            </div>
            <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: "1", title: "Set Up Profile", desc: "Tell us about your nonprofit — mission, programs, budget. 5 minutes." },
                { step: "2", title: "Discover Grants", desc: "AI matches you with grants from our live federal database." },
                { step: "3", title: "AI Writes Draft", desc: "Answer 10 questions. AI generates a complete proposal using your org's data." },
                { step: "4", title: "Review & Submit", desc: "Polish in our editor, invite colleagues, export, and submit to the funder." },
              ].map((item) => (
                <div key={item.step} className="text-center group">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet-600 text-xl font-bold text-white shadow-lg shadow-primary/20 group-hover:shadow-xl group-hover:shadow-primary/30 group-hover:scale-105 transition-all duration-300">{item.step}</div>
                  <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-foreground/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="px-4 py-28">
          <div className="mx-auto max-w-7xl">
            <div className="text-center"><h2 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Trusted by nonprofits</h2></div>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { quote: "GrantCashFlow saved us 15+ hours per application. We won 3 grants in our first quarter — funding we would have missed without a centralized tool.", name: "Maria G.", role: "Executive Director, Community Youth Program" },
                { quote: "As a volunteer grant writer, I was drowning. GrantCashFlow's AI gives me an 80% complete first draft. I submit twice as many proposals now.", name: "James C.", role: "Volunteer Grant Writer" },
                { quote: "We're a 2-person nonprofit. Grant writing used to take weeks. Now we apply to 5-8 grants a month. We actually enjoy the process.", name: "Aisha P.", role: "Co-Founder, Education Nonprofit" },
              ].map((t) => (
                <div key={t.name} className="group rounded-2xl border border-violet-100/50 bg-white p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
                  <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-violet-400 text-violet-400" />)}</div>
                  <blockquote className="text-sm leading-relaxed text-foreground/70">&ldquo;{t.quote}&rdquo;</blockquote>
                  <div className="mt-5 border-t border-violet-100/50 pt-4"><p className="font-semibold text-sm">{t.name}</p><p className="text-xs text-foreground/50">{t.role}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-y border-violet-100/50 bg-gradient-to-r from-violet-50/30 via-white to-violet-50/30 px-4 py-28">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/50">Pricing</p>
              <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Simple, affordable</h2>
              <p className="mt-4 text-lg text-foreground/70">14-day free trial. Cancel anytime.</p>
            </div>
            <div className="mt-16 grid gap-8 sm:grid-cols-2">
              <div className="rounded-2xl border border-violet-100/50 bg-white p-8 text-center transition-all duration-300 hover:shadow-lg">
                <h3 className="font-heading text-xl font-bold">Monthly</h3>
                <p className="mt-1 text-sm text-foreground/70">Flexible, cancel anytime</p>
                <div className="mt-5"><span className="font-heading text-6xl font-extrabold">$18</span><span className="text-foreground/50 text-lg">/mo</span></div>
                <ul className="mt-8 space-y-3 text-left">
                  {["100 AI proposal drafts/month","100 AI scores/month","Advanced grant matching","Deadline calendar + alerts","Unlimited document storage","Budget builder","Team collaboration","Export to PDF + DOCX","Email support"].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground/70"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />{f}</li>
                  ))}
                </ul>
                <Link href="/register"><Button className="mt-8 w-full h-11" variant="outline">Start Free Trial</Button></Link>
              </div>
              <div className="relative rounded-2xl border-2 border-primary bg-white p-8 text-center shadow-2xl shadow-primary/10 transition-all duration-300 hover:shadow-3xl hover:shadow-primary/15 scale-[1.03] bg-gradient-to-b from-white to-violet-50/20">
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-violet-600 text-white shadow-lg px-4 py-1.5 text-sm font-bold">Best Value — Save 33%</Badge>
                <h3 className="font-heading text-xl font-bold">Yearly</h3>
                <p className="mt-1 text-sm text-foreground/70">$144/year ($12/mo) — Save $72</p>
                <div className="mt-5"><span className="font-heading text-6xl font-extrabold">$12</span><span className="text-foreground/50 text-lg">/mo</span></div>
                <p className="mt-2 text-sm font-semibold text-emerald-600">Billed annually</p>
                <ul className="mt-8 space-y-3 text-left">
                  {["150 AI proposal drafts/month","150 AI scores/month","Everything in Monthly","Priority support","Early access to new features"].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground/70"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />{f}</li>
                  ))}
                </ul>
                <Link href="/register"><Button className="mt-8 w-full h-11 bg-gradient-to-r from-primary to-violet-600 shadow-lg shadow-primary/20">Start Free Trial</Button></Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-4 py-28">
          <FAQSchema faqs={faqs} />
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-16">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/50">FAQ</p>
              <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Got questions?</h2>
            </div>
            <FAQList faqs={faqs} />
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-violet-100/50 bg-gradient-to-b from-violet-50/30 to-white px-4 py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Ready to win more grants?</h2>
            <p className="mt-4 text-lg text-foreground/70">Start your 14-day free trial. Cancel anytime.</p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register"><Button size="lg" className="h-12 px-8 bg-gradient-to-r from-primary to-violet-600 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all text-base">Start Free Trial <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/demo"><Button size="lg" variant="outline" className="h-12 px-8 text-base border-2"><Sparkles className="mr-2 h-4 w-4" /> Live Demo</Button></Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-violet-100/50 bg-white/50 px-4 py-14">
          <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2.5 font-heading font-bold text-primary">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-primary to-violet-500"><Sparkles className="h-3.5 w-3.5 text-white" /></div>GrantCashFlow
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-foreground/60">
              <Link href="/score" className="hover:text-foreground transition-colors">Grant Readiness</Link>
              <Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link>
              <Link href="/docs" className="hover:text-foreground transition-colors">Docs</Link>
              <Link href="/compare" className="hover:text-foreground transition-colors">vs GrantCopilot</Link>
              <Link href="/refund" className="hover:text-foreground transition-colors">Refund</Link>
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
            </div>
            <p className="text-sm text-foreground/50">&copy; {new Date().getFullYear()} GrantCashFlow.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
