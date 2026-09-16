import { PurchaseInformation } from "@/components/purchase-information";
import { LegalLinks } from "@/components/legal-links";
import { BusinessDetails } from "@/components/business-details";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { auth } from "@/lib/auth";
import { ArrowRight, Sparkles, CheckCircle2, Search, PenTool, TrendingUp, Calendar, FileText, DollarSign, Users, Download } from "lucide-react";
import { FAQList } from "./faq-list";
import { MobileNav } from "@/components/mobile-nav";
import { FAQSchema } from "@/components/seo/schema";

export default async function LandingPage() {
  const session = await auth();

  const faqs = [
    { q: "How does the AI write proposals?", a: "Our AI uses your organization's profile, uploaded documents, and your answers to 10 simple questions to generate a complete, professional grant proposal draft. You review, edit, and refine before submitting." },
    { q: "Is there a free trial?", a: "Yes! 14-day free trial. You get 10 AI proposal drafts and 10 AI scores during your trial — enough to write several real applications." },
    { q: "Which grants can I find?", a: "We connect directly to Grants.gov for live federal grant listings. We also include curated foundation and corporate grant opportunities." },
    { q: "Can my team collaborate?", a: "You can export drafts to share with colleagues for review. In-app invitations, comments, and approval workflows are not currently included." },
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
                <Link href="/login" className="hidden md:inline-flex"><Button variant="ghost">Sign In</Button></Link>
                <Link href="/register" className="hidden md:inline-flex"><Button className="bg-gradient-to-r from-primary to-violet-600 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">Start Free Trial</Button></Link>
              </>
            )}
            <MobileNav />
          </div>
        </div>
      </header>

      <main className="overflow-x-hidden" id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pt-28 pb-36 sm:px-6 lg:px-8">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-20 right-[10%] max-w-full w-[500px] h-[500px] rounded-full bg-gradient-to-br from-violet-200/30 to-indigo-100/20 blur-3xl" />
            <div className="absolute bottom-10 left-[5%] max-w-full w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-indigo-200/20 to-violet-100/30 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full w-[800px] h-[300px] bg-gradient-to-r from-transparent via-violet-100/10 to-transparent blur-2xl" />
          </div>
          <div className="relative mx-auto max-w-4xl text-center">
            <Badge className="mb-8 bg-violet-100/80 text-violet-700 hover:bg-violet-100 text-sm px-5 py-2 rounded-full border-2 border-violet-200/50 shadow-sm backdrop-blur-sm">
              <Sparkles className="inline h-3.5 w-3.5 mr-1.5" />
              14-Day Free Trial — No Credit Card Required
            </Badge>
            <h1 className="font-heading text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-[5rem] leading-[1.05] text-balance">
              AI that writes
              <br />
              <span className="bg-gradient-to-r from-primary via-violet-500 to-indigo-600 bg-clip-text text-transparent">
                grant proposal drafts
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
          </div>
        </section>

        {/* Trust Stats — static, no fabricated orgs */}
        <section className="border-y border-violet-200/20 bg-gradient-to-r from-violet-50/50 via-white to-violet-50/50 px-4 py-14">
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-primary/40 mb-8">Grant writing, accelerated</p>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-center">
              {[
                { n: 10, label: "AI Drafts in Your Trial" },
                { n: 10, label: "AI Scores in Your Trial" },
                { n: 14, label: "Day Free Trial" },
                { n: 18, label: "per Month", prefix: "$" },
              ].map((stat) => (
                <div key={stat.label} className="group">
                  <p className="font-heading text-3xl font-bold text-primary sm:text-4xl tabular-nums group-hover:scale-105 transition-transform">
                    {stat.prefix || ""}{stat.n.toLocaleString()}
                  </p>
                  <p className="mt-1 text-sm text-foreground/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features — 6 cards with hero card for core feature */}
        <section id="features" className="px-4 py-28 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/50">Everything You Need</p>
              <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">One platform, less stress</h2>
              <p className="mt-4 text-lg text-foreground/70 max-w-lg mx-auto">Every feature built for small nonprofits.</p>
            </div>
            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Hero feature card — AI Proposal Writer */}
              <div className="sm:col-span-2 lg:col-span-1 lg:row-span-2 group rounded-2xl border-2 border-primary/20 bg-gradient-to-b from-white to-violet-50/30 p-8 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-0.5">
                <div className="mb-5 text-primary group-hover:scale-110 transition-all duration-300">
                  <PenTool className="h-10 w-10" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-bold">AI Proposal Writer</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/60">
                  Answer 10 simple questions. Our AI generates a complete, professional grant proposal draft using your organization's documents — 501(c)(3), 990s, past proposals, and budgets. Review, edit, and refine before submitting. AI drafts require human review; funding is not guaranteed.
                </p>
                <Link href="/register" className="mt-6 inline-flex items-center text-sm font-semibold text-primary hover:underline">Try it free <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Link>
              </div>
              {[
                { icon: Search, title: "AI Grant Discovery", desc: "Search thousands of federal grants live. Filter by category, funder, and amount." },
                { icon: TrendingUp, title: "AI Proposal Scoring", desc: "Get scores on clarity, completeness, and competitiveness with actionable feedback." },
                { icon: Calendar, title: "Deadline Calendar", desc: "Overdue, upcoming, and unscheduled views with color-coded urgency." },
                { icon: FileText, title: "Document Vault", desc: "Organize your documents and provide supported text files for AI context. PDF text extraction is not yet available." },
                { icon: Download, title: "Proposal Export", desc: "Download DOCX drafts or use browser print-to-PDF to share your proposal for review." },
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
                { step: "4", title: "Review & Submit", desc: "Polish in our editor, export for review, and submit through the funder." },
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

        {/* Transparency — replaces fabricated testimonials */}
        <section className="px-4 py-28">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/50 mb-4">Our Commitment</p>
            <h2 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl mb-8">Built for small nonprofits, by real grant writers</h2>
            <div className="grid gap-6 sm:grid-cols-3 text-left">
              {[
                { title: "Transparent pricing", desc: "$18/month or $12/month yearly. No hidden fees, no per-seat pricing, no surprise price hikes. 14-day free trial — no credit card required to start.", icon: DollarSign },
                { title: "AI as your assistant", desc: "Our AI drafts proposals, scores them, and finds grants — but you stay in control. Review every word, edit freely, and submit through official portals yourself.", icon: Sparkles },
                { title: "Pre-launch, building with you", desc: "We're early and honest about it. This page uses illustrative examples while we work with our first nonprofit partners. Want to shape the product? Join our trial.", icon: Users },
              ].map(({ title, desc, icon: Icon }) => (
                <div key={title} className="rounded-2xl border border-violet-100/50 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                  <div className="mb-4 text-primary/60"><Icon className="h-7 w-7" aria-hidden="true" /></div>
                  <h3 className="font-heading text-base font-semibold mb-2">{title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/60">{desc}</p>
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
                  {["100 AI proposal drafts per 30 days","100 AI scores per 30 days","Advanced grant matching","Deadline calendar","Document organization","Export to PDF + DOCX","Email support"].map((f) => (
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
                  {["100 AI proposal drafts per 30 days","100 AI scores per 30 days","Everything in Monthly","Annual billing","Email support"].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground/70"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />{f}</li>
                  ))}
                </ul>
                <Link href="/register"><Button className="mt-8 w-full h-11 bg-gradient-to-r from-primary to-violet-600 shadow-lg shadow-primary/20">Start Free Trial</Button></Link>
              </div>
            </div>
          </div>
        </section>

        <div className="px-4 pb-12"><PurchaseInformation /></div>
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
            <h2 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Ready to prepare your next proposal?</h2>
            <p className="mt-4 text-lg text-foreground/70">Start your 14-day free trial. No credit card required.</p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register"><Button size="lg" className="h-12 px-8 bg-gradient-to-r from-primary to-violet-600 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all text-base">Start Free Trial <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/demo"><Button size="lg" variant="outline" className="h-12 px-8 text-base border-2"><Sparkles className="mr-2 h-4 w-4" /> Live Demo</Button></Link>
            </div>
          </div>
        </section>

        {/* Footer — grouped */}
        <footer className="border-t border-violet-100/50 bg-white/50 px-4 py-14">
          <div className="mx-auto max-w-7xl grid gap-8 sm:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5 font-heading font-bold text-primary mb-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-primary to-violet-500"><Sparkles className="h-3.5 w-3.5 text-white" /></div>GrantCashFlow
              </div>
              <p className="text-sm text-foreground/40">AI grant writing for small nonprofits.</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground/30 mb-3">Product</p>
              <div className="flex flex-col gap-2 text-sm text-foreground/60">
                <Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link>
                <Link href="/docs" className="hover:text-foreground transition-colors">Docs</Link>
                <Link href="/score" className="hover:text-foreground transition-colors">Grant Readiness Quiz</Link>
                <Link href="/demo" className="hover:text-foreground transition-colors">Live Demo</Link>
                <Link href="/compare" className="hover:text-foreground transition-colors">vs GrantCopilot</Link>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground/30 mb-3">Legal</p>
              <div className="flex flex-col gap-2 text-sm text-foreground/60">
                <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
                <Link href="/refund" className="hover:text-foreground transition-colors">Refund Policy</Link>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-7xl mt-10 pt-6 border-t border-violet-100/30 text-center">
            <p className="text-sm text-foreground/40">&copy; {new Date().getFullYear()} GrantCashFlow.</p>
          </div>
        <div className="mx-auto mt-8 max-w-3xl"><LegalLinks /><div className="mt-8"><BusinessDetails /></div></div></footer>
      </main>
    </div>
  );
}
