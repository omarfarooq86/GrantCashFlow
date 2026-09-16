import { LegalLinks } from "@/components/legal-links";
import { BusinessDetails } from "@/components/business-details";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { Sparkles } from "lucide-react";

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <div className="flex flex-col min-h-screen bg-[#faf8f4] bg-warm overflow-x-hidden">
      <header className="sticky top-0 z-50 border-b border-violet-200/30 bg-[#faf8f4]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-primary">GrantCashFlow</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/demo"><Button variant="ghost" size="sm">Live Demo</Button></Link>
            {session ? (
              <Link href="/dashboard"><Button size="sm">Dashboard</Button></Link>
            ) : (
              <Link href="/register"><Button size="sm">Start Free Trial</Button></Link>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-x-hidden">{children}</main>
      <footer className="border-t border-violet-200/30 bg-white/40 px-4 py-10">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2.5 font-display font-semibold text-primary">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            GrantCashFlow
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-foreground/60">
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href="/blog" className="hover:text-foreground">Blog</Link>
            <Link href="/demo" className="hover:text-foreground">Demo</Link>
          </div>
          <p className="text-sm text-foreground/50">&copy; {new Date().getFullYear()} GrantCashFlow.</p>
        </div>
      <div className="mx-auto mt-8 max-w-3xl"><LegalLinks /><div className="mt-8"><BusinessDetails /></div></div></footer>
    </div>
  );
}
