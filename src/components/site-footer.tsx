import Link from "next/link";
import { LegalLinks } from "@/components/legal-links";
import { BUSINESS } from "@/lib/business";

export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`border-t border-violet-200/30 bg-white/40 px-4 py-8 ${className}`}>
      <div className="mx-auto max-w-7xl space-y-5 text-center text-sm text-foreground/70">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {BUSINESS.brand} · {BUSINESS.name}</p>
          <a href={`mailto:${BUSINESS.email}`} className="hover:underline">{BUSINESS.email}</a>
        </div>
        <LegalLinks />
        <nav aria-label="Resources" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          <Link href="/blog" className="hover:underline">Blog</Link>
          <Link href="/docs" className="hover:underline">Docs</Link>
          <Link href="/score" className="hover:underline">Grant Readiness Quiz</Link>
          <Link href="/demo" className="hover:underline">Live Demo</Link>
          <Link href="/compare" className="hover:underline">vs GrantCopilot</Link>
        </nav>
      </div>
    </footer>
  );
}
