"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Shield, CreditCard, CheckCircle2, Sparkles } from "lucide-react";
import { usePaddle } from "@/components/providers/paddle-provider";

export default function CheckoutPage() {
  const paddle = usePaddle();
  const [plan, setPlan] = useState<"monthly" | "yearly" | null>(null);
  const [opening, setOpening] = useState(false);

  const monthlyId = process.env.NEXT_PUBLIC_PADDLE_MONTHLY_PRICE_ID;
  const yearlyId = process.env.NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID;

  useEffect(() => {
    if (paddle && plan) {
      const priceId = plan === "monthly" ? monthlyId : yearlyId;
      if (!priceId) return;
      // Save plan choice to the database immediately (don't wait for the
      // webhook) and grab the org ID so we can pass it to Paddle as customData.
      // Paddle echoes customData back in webhook events, which is how the
      // webhook knows which organization a subscription belongs to.
      (async () => {
        let organizationId: string | null = null;
        try {
          const res = await fetch("/api/organization/upgrade-self", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ plan }),
          });
          const data = await res.json();
          organizationId = data.organizationId || null;
        } catch {}
        setOpening(true);
        document.body.style.overflow = "hidden";
        paddle.Checkout.open({
          items: [{ priceId, quantity: 1 }],
          customData: organizationId ? { organizationId } : undefined,
          settings: {
            displayMode: "overlay",
            variant: "one-page",
            allowLogout: false,
            successUrl: `${window.location.origin}/onboarding`,
          },
        });
        const checkClosed = setInterval(() => {
          if (!document.querySelector("[data-paddle-checkout]")) {
            document.body.style.overflow = "";
            clearInterval(checkClosed);
            setOpening(false);
          }
        }, 500);
      })();
    }
  }, [paddle, plan, monthlyId, yearlyId]);

  if (plan) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f7fc] px-4">
        <div className="max-w-md w-full text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet-600 shadow-xl shadow-primary/20">
            <Loader2 className="h-8 w-8 animate-spin text-white" />
          </div>
          <h1 className="font-heading text-2xl font-bold">Opening checkout...</h1>
          <p className="mt-2 text-sm text-foreground/70">
            {plan === "monthly" ? "$18/month" : "$12/month"} — 14-day free trial
          </p>
          <Button className="mt-6" variant="outline" onClick={() => setPlan(null)}>Go back</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#f8f7fc] to-white px-4">
      <div className="max-w-lg w-full">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet-600 shadow-xl shadow-primary/20">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">Choose Your Plan</h1>
          <p className="mt-2 text-sm text-foreground/70">
            Select a plan to start your 14-day free trial. Cancel anytime.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Monthly */}
          <div className="group rounded-2xl border border-violet-100/50 bg-white p-6 text-center transition-all hover:shadow-lg hover:border-primary/20 cursor-pointer" onClick={() => setPlan("monthly")}>
            <h3 className="font-heading text-lg font-bold">Monthly</h3>
            <p className="mt-1 text-xs text-foreground/50">Flexible, cancel anytime</p>
            <div className="mt-4"><span className="font-heading text-4xl font-extrabold">$18</span><span className="text-foreground/50">/mo</span></div>
            <p className="mt-3 text-xs text-violet-600 font-medium">14-day free trial</p>
            <Button className="mt-5 w-full" variant="outline" onClick={(e) => { e.stopPropagation(); setPlan("monthly"); }}>
              <CreditCard className="mr-2 h-4 w-4" /> Select
            </Button>
          </div>

          {/* Yearly */}
          <div className="group relative rounded-2xl border-2 border-primary bg-gradient-to-b from-white to-violet-50/20 p-6 text-center transition-all hover:shadow-xl hover:shadow-primary/10 cursor-pointer scale-[1.03]" onClick={() => setPlan("yearly")}>
            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-violet-600 text-white shadow-lg px-3 py-1 text-xs font-bold">Save 33%</Badge>
            <h3 className="font-heading text-lg font-bold">Yearly</h3>
            <p className="mt-1 text-xs text-foreground/50">$144/year — best value</p>
            <div className="mt-4"><span className="font-heading text-4xl font-extrabold">$12</span><span className="text-foreground/50">/mo</span></div>
            <p className="mt-3 text-xs text-violet-600 font-medium">14-day free trial · Save $72/year</p>
            <Button className="mt-5 w-full bg-gradient-to-r from-primary to-violet-600 shadow-md shadow-primary/20" onClick={(e) => { e.stopPropagation(); setPlan("yearly"); }}>
              <CreditCard className="mr-2 h-4 w-4" /> Select
            </Button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-violet-700 bg-violet-50 rounded-xl py-2 px-4">
            <Shield className="h-3.5 w-3.5" />
            Cancel anytime before trial ends — no charge
          </div>
        </div>
      </div>
    </div>
  );
}
