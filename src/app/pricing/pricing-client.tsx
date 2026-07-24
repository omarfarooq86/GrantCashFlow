"use client";

import { useState, useEffect } from "react";
import { usePaddle } from "@/components/providers/paddle-provider";
import { TIERS } from "./tiers";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Loader2 } from "lucide-react";

interface PriceData {
  formattedTotal: string;
  formattedSubtotal: string;
  formattedTax: string;
}

export function PricingClient({ country }: { country: string | null }) {
  const paddle = usePaddle();
  const [prices, setPrices] = useState<Record<string, PriceData>>({});
  const [loadingPrices, setLoadingPrices] = useState(true);
  const [checkoutPlan, setCheckoutPlan] = useState<string | null>(null);

  useEffect(() => {
    if (!paddle) return;
    const ids = [TIERS[0].priceId, TIERS[1].priceId];
    Promise.all(
      ids.map((priceId) =>
        paddle.PricePreview({
          items: [{ priceId, quantity: 1 }],
          ...(country ? { address: { countryCode: country as any } } : {}),
        }).then((r) => ({
          priceId,
          formattedTotal: r?.data?.details?.lineItems?.[0]?.formattedTotals?.total || "...",
          formattedSubtotal: r?.data?.details?.lineItems?.[0]?.formattedTotals?.subtotal || "...",
          formattedTax: r?.data?.details?.lineItems?.[0]?.formattedTotals?.tax || "...",
        }))
      )
    ).then((results) => {
      const map: Record<string, PriceData> = {};
      results.forEach((r) => { map[r.priceId] = r; });
      setPrices(map);
      setLoadingPrices(false);
    }).catch(() => setLoadingPrices(false));
  }, [paddle, country]);

  const openCheckout = (priceId: string, planName: string) => {
    if (!paddle) return;
    setCheckoutPlan(planName);
    // Prevent double scrollbar when overlay opens
    document.body.style.overflow = "hidden";
    paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      settings: {
        displayMode: "overlay",
        variant: "one-page",
        allowLogout: false,
        successUrl: `${window.location.origin}/welcome`,
      },
      ...(country ? { address: { countryCode: country as any } } : {}),
    });
    // Restore scroll when checkout closes
    const checkClosed = setInterval(() => {
      if (!document.querySelector('[data-paddle-checkout]')) {
        document.body.style.overflow = "";
        clearInterval(checkClosed);
      }
    }, 500);
    setCheckoutPlan(null);
  };

  return (
    <div className="grid gap-8 sm:grid-cols-2 max-w-3xl mx-auto">
      {TIERS.map((tier) => {
        const price = prices[tier.priceId];
        const isYearly = tier.name === "Yearly";
        return (
          <div
            key={tier.name}
            className={`relative rounded-2xl border p-8 text-center ${
              tier.highlight
                ? "border-primary ring-2 ring-primary/10 bg-white shadow-2xl shadow-primary/10 scale-[1.03]"
                : "border-violet-200/20 bg-white/80"
            }`}
          >
            {tier.highlight && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground shadow-lg">
                Best Value — Save {tier.discount}
              </Badge>
            )}
            <h3 className="font-heading text-xl font-semibold">{tier.name}</h3>
            <p className="mt-1 text-sm text-foreground/50">{tier.description}</p>

            <div className="mt-5">
              {loadingPrices ? (
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              ) : price ? (
                <>
                  <span className="font-heading text-5xl font-bold">
                    {price.formattedTotal}
                  </span>
                  <span className="text-foreground/40 text-sm">
                    {isYearly ? "/year" : "/mo"}
                  </span>
                </>
              ) : (
                <span className="font-heading text-5xl font-bold text-primary">
                  ${isYearly ? "144" : "18"}
                  <span className="text-foreground/40 text-sm">{isYearly ? "/yr" : "/mo"}</span>
                </span>
              )}
            </div>
            {isYearly && (
              <p className="mt-2 text-sm font-medium text-emerald-600">
                ${tier.savings} cheaper than monthly
              </p>
            )}

            <ul className="mt-8 space-y-3 text-left">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground/70">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  {f}
                </li>
              ))}
            </ul>

            <Button
              className="mt-8 w-full h-11"
              variant={tier.highlight ? "default" : "outline"}
              disabled={!paddle || checkoutPlan === tier.name}
              onClick={() => openCheckout(tier.priceId, tier.name)}
            >
              {checkoutPlan === tier.name ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Opening...</>
              ) : (
                <>Subscribe</>
              )}
            </Button>
          </div>
        );
      })}
    </div>
  );
}
