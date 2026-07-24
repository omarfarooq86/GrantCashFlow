"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { X, AlertTriangle } from "lucide-react";

export function TrialBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="flex items-center justify-between gap-4 bg-amber-50 border-b border-amber-200 px-6 py-3">
      <div className="flex items-center gap-2 text-sm text-amber-800">
        <AlertTriangle className="h-4 w-4 flex-shrink-0" />
        <span>Your 14-day trial has ended. Upgrade to keep full access.</span>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <Link href="/dashboard/settings">
          <Button size="sm" variant="default" className="bg-amber-600 hover:bg-amber-700 text-white h-7 text-xs">
            Upgrade Now
          </Button>
        </Link>
        <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => setDismissed(true)}>
          <X className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}
