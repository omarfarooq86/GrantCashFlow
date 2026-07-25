"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";

export default function WelcomePage() {
  const [syncing, setSyncing] = useState(true);

  useEffect(() => {
    // Sync subscription to our database after Paddle checkout success
    fetch("/api/organization/upgrade-self", { method: "POST" })
      .then(() => setSyncing(false))
      .catch(() => setSyncing(false));
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf8f4] bg-warm px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
          <Sparkles className="h-8 w-8 text-emerald-600" />
        </div>
        <h1 className="font-heading text-3xl font-bold tracking-tight">Welcome to GrantCashFlow!</h1>
        <p className="mt-4 text-lg text-foreground/60">
          {syncing
            ? "Setting up your account..."
            : "Your subscription is being activated. You'll receive a confirmation email shortly. In the meantime, start writing winning grant proposals."
          }
        </p>
        <Link href="/dashboard">
          <Button size="lg" className="mt-8 h-12 px-8 bg-gradient-to-r from-primary to-violet-600 shadow-lg shadow-primary/20">
            {syncing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Setting up...</> : <><ArrowRight className="mr-2 h-4 w-4" /> Go to Dashboard</>}
          </Button>
        </Link>
      </div>
    </div>
  );
}
