"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button onClick={() => setOpen(!open)} className="p-2 -mr-2 text-foreground/60 hover:text-foreground" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 border-b border-violet-100/50 bg-white/95 backdrop-blur-xl shadow-lg">
          <nav className="flex flex-col px-4 py-4 gap-1">
            <a href="#features" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-[15px] text-foreground/60 hover:text-foreground hover:bg-violet-50 transition-colors">Features</a>
            <a href="#how-it-works" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-[15px] text-foreground/60 hover:text-foreground hover:bg-violet-50 transition-colors">How It Works</a>
            <a href="#pricing" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-[15px] text-foreground/60 hover:text-foreground hover:bg-violet-50 transition-colors">Pricing</a>
            <a href="#faq" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-[15px] text-foreground/60 hover:text-foreground hover:bg-violet-50 transition-colors">FAQ</a>
            <div className="border-t border-violet-100/50 mt-2 pt-2 flex gap-2">
              <Link href="/login" onClick={() => setOpen(false)} className="flex-1 text-center py-2.5 text-sm font-medium text-foreground/70 hover:text-foreground rounded-lg hover:bg-violet-50 transition-colors">Sign In</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="flex-1 text-center py-2.5 text-sm font-medium text-white bg-primary rounded-lg hover:opacity-90 transition-opacity">Start Free Trial</Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
