"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQ {
  q: string;
  a: string;
}

export function FAQList({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="rounded-xl border border-violet-200/20 bg-white/80 px-6"
        >
          <button
            className="flex w-full items-center justify-between py-4 text-left font-medium hover:cursor-pointer"
            onClick={() => setOpen(open === i ? null : i)}
          >
            {faq.q}
            <ChevronDown
              className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${
                open === i ? "rotate-180" : ""
              }`}
            />
          </button>
          {open === i && (
            <div className="text-sm text-foreground/70 leading-relaxed pb-4">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
