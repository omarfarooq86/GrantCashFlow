"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, ArrowRight, Shield, CreditCard } from "lucide-react";
import { usePaddle } from "@/components/providers/paddle-provider";

export default function CheckoutPage() {
  const paddle = usePaddle();
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const [skipped, setSkipped] = useState(false);

  const priceId = process.env.NEXT_PUBLIC_PADDLE_MONTHLY_PRICE_ID;

  const openCheckout = () => {
    if (!paddle || !priceId) return;
    setOpening(true);
    document.body.style.overflow = "hidden";
    paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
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
  };

  const handleSkip = () => {
    setSkipped(true);
    router.push("/onboarding");
  };

  useEffect(() => {
    if (paddle) openCheckout();
  }, [paddle]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf8f4] px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <CreditCard className="h-7 w-7 text-primary" />
          </div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">Start Your 14-Day Free Trial</h1>
          <p className="mt-2 text-sm text-foreground/70">
            Enter your card details to activate your trial. You won&apos;t be charged until the trial ends.
          </p>
        </div>

        <Card className="border-violet-200/30 shadow-xl mb-4">
          <CardContent className="pt-6 text-center space-y-3">
            <div className="flex items-center justify-center gap-2 text-sm text-emerald-700 bg-emerald-50 rounded-xl py-2 px-4">
              <Shield className="h-4 w-4" />
              Cancel anytime before trial ends — no charge
            </div>
            <p className="text-xs text-foreground/50">
              $18/month after trial. Your card is securely processed by Paddle.
            </p>
            <Button
              size="lg"
              className="w-full h-12 shadow-lg shadow-primary/20"
              onClick={openCheckout}
              disabled={!paddle || opening}
            >
              {opening ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Opening checkout...</>
              ) : (
                <><CreditCard className="mr-2 h-4 w-4" /> Enter Card to Start Trial</>
              )}
            </Button>
          </CardContent>
        </Card>

        <button
          onClick={handleSkip}
          disabled={skipped}
          className="text-sm text-foreground/40 hover:text-foreground/60 transition-colors"
        >
          {skipped ? "Redirecting..." : "Skip for now — start with free plan"}
        </button>
      </div>
    </div>
  );
}
