"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Save, CreditCard, Settings } from "lucide-react";
import { usePaddle } from "@/components/providers/paddle-provider";
import { toast } from "sonner";

interface OrgData {
  id: string;
  name: string;
  ein: string | null;
  mission: string | null;
  website: string | null;
  annualBudget: number | null;
  employeeCount: number;
  serviceArea: string | null;
  subscription?: { planTier: string; status: string; trialEndsAt: string | null } | null;
}

export default function SettingsPage() {
  const [org, setOrg] = useState<OrgData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({ name: "", ein: "", mission: "", website: "", annualBudget: "", employeeCount: "1", serviceArea: "" });

  const loadOrg = () => {
    fetch("/api/organization")
      .then((r) => r.json())
      .then((data) => {
        const o = data.organization;
        setOrg(o);
        if (o) setForm({
          name: o.name || "", ein: o.ein || "", mission: o.mission || "",
          website: o.website || "", annualBudget: o.annualBudget?.toString() || "",
          employeeCount: o.employeeCount?.toString() || "1", serviceArea: o.serviceArea || "",
        });
        setIsLoading(false);
      });
  };

  useEffect(() => { loadOrg(); }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/organization", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast.success("Settings saved!");
        loadOrg();
      } else {
        const d = await res.json();
        toast.error(d.error || "Failed to save");
      }
    } catch { toast.error("Failed to save. Check your connection."); }
    finally { setIsSaving(false); }
  };

  const paddle = usePaddle();

  const handleUpgrade = async (plan: string) => {
    if (!org) return;
    const priceId = plan === "monthly"
      ? process.env.NEXT_PUBLIC_PADDLE_MONTHLY_PRICE_ID
      : process.env.NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID;

    if (paddle && priceId) {
      document.body.style.overflow = "hidden";
      paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        settings: { displayMode: "overlay", variant: "one-page" },
      });
      const checkClosed = setInterval(() => {
        if (!document.querySelector('[data-paddle-checkout]')) {
          document.body.style.overflow = "";
          clearInterval(checkClosed);
        }
      }, 500);
      return;
    }

    // Fallback: direct DB upgrade
    try {
      const fallback = await fetch(`/api/organization/${org.id}/upgrade`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      if (fallback.ok) {
        toast.success(`Upgraded to ${plan}!`);
        loadOrg();
      } else {
        toast.error("Checkout unavailable.");
      }
    } catch { toast.error("Checkout unavailable."); }
  };

  const handlePortal = async () => {
    try {
      const res = await fetch("/api/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error(data.error || "Portal unavailable");
      }
    } catch { toast.error("Portal unavailable."); }
  };

  const trialEnds = org?.subscription?.trialEndsAt ? new Date(org.subscription.trialEndsAt) : null;
  const daysLeft = trialEnds ? Math.ceil((trialEnds.getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : 0;
  const isTrialing = org?.subscription?.status === "trialing";
  const isExpired = isTrialing && daysLeft <= 0;
  const currentPlan = org?.subscription?.planTier || "free";
  const subStatus = org?.subscription?.status || "active";
  const hasPaidPlan = (currentPlan === "monthly" || currentPlan === "yearly") && (subStatus === "active" || subStatus === "trialing");
  const isOnTrial = subStatus === "trialing" && currentPlan !== "free";

  if (isLoading) return <div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-64 w-full rounded-xl" /></div>;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-foreground/50">Manage your organization profile and subscription.</p>
      </div>

      {/* Trial Banner */}
      {isTrialing && !isExpired && (
        <Card className="border-amber-200/50 bg-amber-50/30">
          <CardContent className="py-4">
            <p className="text-sm font-medium text-amber-800">
              ⏳ Trial active — {daysLeft} day{daysLeft !== 1 ? "s" : ""} remaining.
              <span className="ml-2 font-normal">Upgrade to keep full access after your trial ends.</span>
            </p>
          </CardContent>
        </Card>
      )}
      {isExpired && (
        <Card className="border-red-200/50 bg-red-50/30">
          <CardContent className="py-4">
            <p className="text-sm font-medium text-red-700">
              ⚠️ Your trial has expired. Upgrade to a paid plan to continue using all features.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Organization Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Settings className="h-5 w-5" />Organization Profile</CardTitle>
          <CardDescription>This information is used by AI to personalize grant proposals.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>Organization Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-2"><Label>EIN / Tax ID</Label><Input value={form.ein} onChange={(e) => setForm({ ...form, ein: e.target.value })} /></div>
            <div className="space-y-2"><Label>Website</Label><Input value={form.website} type="url" onChange={(e) => setForm({ ...form, website: e.target.value })} /></div>
            <div className="space-y-2"><Label>Annual Budget ($)</Label><Input value={form.annualBudget} type="number" onChange={(e) => setForm({ ...form, annualBudget: e.target.value })} /></div>
            <div className="space-y-2"><Label>Employees</Label><Input value={form.employeeCount} type="number" onChange={(e) => setForm({ ...form, employeeCount: e.target.value })} /></div>
            <div className="space-y-2"><Label>Service Area</Label><Input value={form.serviceArea} placeholder="e.g., Chicago, IL metropolitan area" onChange={(e) => setForm({ ...form, serviceArea: e.target.value })} /></div>
          </div>
          <div className="space-y-2"><Label>Mission Statement</Label><Textarea value={form.mission} onChange={(e) => setForm({ ...form, mission: e.target.value })} rows={3} /></div>
          <Button onClick={handleSave} disabled={isSaving}><Save className="mr-2 h-4 w-4" />{isSaving ? "Saving..." : "Save Changes"}</Button>
        </CardContent>
      </Card>

      {/* Subscription */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" />Subscription</CardTitle>
          <CardDescription>Manage your plan.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-3">
            <Badge variant="default" className="text-sm px-3 py-1">
              {currentPlan === "free" ? "Free Tier" : isOnTrial ? `${currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)} (Trial)` : currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)}
            </Badge>
            {isTrialing && trialEnds && <span className="text-sm text-foreground/50">Ends {trialEnds.toLocaleDateString()}</span>}
            {hasPaidPlan && (
              <Button variant="ghost" size="sm" className="ml-auto" onClick={handlePortal}>
                Manage Billing →
              </Button>
            )}
          </div>
          {!hasPaidPlan ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardContent className="pt-6 text-center">
                  <h3 className="font-heading text-lg font-semibold">Monthly</h3>
                  <p className="mt-1 text-sm text-foreground/50">Flexible, cancel anytime</p>
                  <p className="text-3xl font-bold mt-2">$18<span className="text-sm font-normal text-foreground/40">/mo</span></p>
                  <Button className="mt-4 w-full" onClick={() => handleUpgrade("monthly")}>Upgrade</Button>
                </CardContent>
              </Card>
              <Card className="border-2 border-primary ring-1 ring-primary/20 bg-primary/5">
                <CardContent className="pt-6 text-center">
                  <Badge className="mb-2 bg-primary text-primary-foreground">Best Value</Badge>
                  <h3 className="font-heading text-lg font-semibold">Yearly</h3>
                  <p className="mt-1 text-sm text-foreground/50">$144 billed annually</p>
                  <p className="text-3xl font-bold mt-2">$12<span className="text-sm font-normal text-foreground/40">/mo</span></p>
                  <p className="text-sm font-medium text-emerald-600 mt-1">Save 33%</p>
                  <Button className="mt-4 w-full bg-gradient-to-r from-primary to-violet-600" onClick={() => handleUpgrade("yearly")}>Upgrade</Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-200/50 bg-emerald-50/30 p-6 text-center">
              <p className="font-heading text-lg font-semibold text-emerald-800">
                ✅ You&apos;re on the {currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)} plan
              </p>
              <p className="text-sm text-emerald-700 mt-1">
                {isOnTrial ? "Your 14-day free trial is active." : "Your subscription is active."}
                {" "}Use the button above to manage billing, update payment method, or cancel.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
