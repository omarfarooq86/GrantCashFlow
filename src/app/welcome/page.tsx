"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";

type Phase = "checking" | "active" | "pending";

export default function WelcomePage() {
  const [phase, setPhase] = useState<Phase>("checking");
  const [pollKey, setPollKey] = useState(0);

  useEffect(() => {
    // Paired with the ?session_id= the server appends to the success URL.
    // Read from window rather than useSearchParams to avoid needing a Suspense
    // boundary around this page.
    const hasSession = new URLSearchParams(window.location.search).has("session_id");

    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 6;

    // Entitlement is granted by the Stripe webhook, which is asynchronous and
    // can land a moment after the browser returns here. Poll briefly, then
    // stop and let the user continue rather than spinning forever.
    const check = async () => {
      attempts += 1;
      try {
        const res = await fetch("/api/organization");
        if (res.ok) {
          const { organization } = await res.json();
          const plan = organization?.subscription?.planTier;
          if (!cancelled && plan && plan !== "free") {
            setPhase("active");
            return;
          }
        }
      } catch {
        // fall through to the retry/stop logic below
      }
      if (cancelled) return;
      if (attempts >= maxAttempts) {
        setPhase("pending");
        return;
      }
      setTimeout(check, 2000);
    };

    if (!hasSession) {
      // Someone landed here directly (e.g. right after registering).
      setPhase("pending");
      return;
    }
    check();

    return () => {
      cancelled = true;
    };
  }, [pollKey]);

  const message =
    phase === "checking"
      ? "Confirming your payment…"
      : phase === "active"
        ? "Your subscription is active. You'll receive a confirmation email shortly. Start writing winning grant proposals."
        : "We're still confirming your payment with Stripe. This can take a moment — if your plan doesn't appear in Settings shortly, contact contact@grantcashflow.com.";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf8f4] bg-warm px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100">
          <Sparkles className="h-8 w-8 text-violet-600" />
        </div>
        <h1 className="font-heading text-3xl font-bold tracking-tight">Welcome to GrantCashFlow!</h1>
        <p className="mt-4 text-lg text-foreground/60">{message}</p>
        {phase === "pending" && (
          <button
            type="button"
            onClick={() => { setPhase("checking"); setPollKey(k => k + 1); }}
            className="mt-4 text-sm underline"
          >
            Check again
          </button>
        )}
        <Link href="/dashboard">
          <Button size="lg" className="mt-8 h-12 px-8 bg-gradient-to-r from-primary to-violet-600 shadow-lg shadow-primary/20">
            {phase === "checking" ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Confirming…</> : <><ArrowRight className="mr-2 h-4 w-4" /> Go to Dashboard</>}
          </Button>
        </Link>
      </div>
    </div>
  );
}
