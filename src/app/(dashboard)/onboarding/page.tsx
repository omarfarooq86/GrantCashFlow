"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Upload, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

const steps = [
  { id: 1, title: "Your Organization", description: "Basic information about your nonprofit" },
  { id: 2, title: "Program Details", description: "What you do and who you serve" },
  { id: 3, title: "Documents", description: "Upload key documents (optional for now)" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const reader = new FileReader();
      const content = await new Promise<string>((resolve) => {
        reader.onload = (ev) => resolve(ev.target?.result as string || "");
        if (file.name.endsWith(".pdf")) {
          resolve(`[PDF: ${file.name}]`);
        } else {
          reader.readAsText(file);
        }
      });
      const res = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: file.name,
          type: "other",
          fileUrl: `documents://${file.name}`,
          content: content.slice(0, 50000),
        }),
      });
      if (res.ok) {
        setUploaded((u) => u + 1);
        toast.success("Document uploaded");
      } else {
        toast.error("Upload failed. Try again.");
      }
    } catch { toast.error("Upload failed."); }
    finally { setUploading(false); if (fileRef.current) fileRef.current.value = ""; }
  };

  const [form, setForm] = useState({
    orgName: "",
    ein: "",
    mission: "",
    website: "",
    annualBudget: "",
    employeeCount: "1",
    serviceArea: "",
    programs: "",
    beneficiaries: "",
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/organization", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to create organization:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                    step > s.id
                      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      : step === s.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-zinc-100 text-zinc-400 dark:bg-zinc-800"
                  }`}
                >
                  {step > s.id ? <CheckCircle2 className="h-4 w-4" /> : s.id}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`mx-2 h-0.5 w-12 sm:w-16 ${
                      step > s.id ? "bg-green-200" : "bg-zinc-200 dark:bg-zinc-700"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <h2 className="text-lg font-semibold">{steps[step - 1].title}</h2>
            <p className="text-sm text-zinc-500">{steps[step - 1].description}</p>
          </div>
        </div>

        <Card>
          <CardContent className="pt-6">
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="orgName">Organization Name *</Label>
                  <Input
                    id="orgName"
                    placeholder="e.g., YouthBuild Community Center"
                    value={form.orgName}
                    onChange={(e) => updateField("orgName", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ein">EIN / Tax ID</Label>
                  <Input
                    id="ein"
                    placeholder="XX-XXXXXXX"
                    value={form.ein}
                    onChange={(e) => updateField("ein", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mission">Mission Statement</Label>
                  <Textarea
                    id="mission"
                    placeholder="What is your organization's core mission?"
                    value={form.mission}
                    onChange={(e) => updateField("mission", e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://yournonprofit.org"
                    value={form.website}
                    onChange={(e) => updateField("website", e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="annualBudget">Annual Budget (USD)</Label>
                  <Input
                    id="annualBudget"
                    type="number"
                    placeholder="e.g., 250000"
                    value={form.annualBudget}
                    onChange={(e) => updateField("annualBudget", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employeeCount">Number of Employees</Label>
                  <Input
                    id="employeeCount"
                    type="number"
                    value={form.employeeCount}
                    onChange={(e) => updateField("employeeCount", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceArea">Service Area</Label>
                  <Input
                    id="serviceArea"
                    placeholder="e.g., Chicago, IL metropolitan area"
                    value={form.serviceArea}
                    onChange={(e) => updateField("serviceArea", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="programs">Core Programs</Label>
                  <Textarea
                    id="programs"
                    placeholder="Describe your main programs and services..."
                    value={form.programs}
                    onChange={(e) => updateField("programs", e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="beneficiaries">Who Do You Serve?</Label>
                  <Input
                    id="beneficiaries"
                    placeholder="e.g., at-risk youth, underserved communities, etc."
                    value={form.beneficiaries}
                    onChange={(e) => updateField("beneficiaries", e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div
                  className="rounded-lg border-2 border-dashed p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => fileRef.current?.click()}
                >
                  <Upload className="mx-auto mb-3 h-8 w-8 text-zinc-300" />
                  <p className="text-sm font-medium">
                    {uploading ? "Uploading..." : "Click to upload documents"}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    501(c)(3) letter, 990 tax form, past proposals, board list (.txt, .pdf, .csv)
                  </p>
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".txt,.csv,.md,.json,.pdf"
                    className="hidden"
                    onChange={handleFileUpload}
                    disabled={uploading}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    disabled={uploading}
                    onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}
                  >
                    {uploading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Uploading...</> : "Browse Files"}
                  </Button>
                </div>
                {uploaded > 0 && <p className="text-center text-sm text-emerald-600">{uploaded} document{uploaded > 1 ? "s" : ""} uploaded</p>}
                <p className="text-center text-sm text-zinc-400">
                  You can skip this and upload documents later.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-6 flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          {step < 3 ? (
            <Button onClick={() => setStep(step + 1)}>
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Complete Setup"}
              {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
