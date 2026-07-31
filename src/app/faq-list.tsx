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
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        const headerId = `faq-header-${i}`;
        const panelId = `faq-panel-${i}`;
        return (
          <div
            key={i}
            className="rounded-xl border border-violet-200/20 bg-white/80 px-6"
          >
            <h3>
              <button
                id={headerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between py-4 text-left font-medium hover:cursor-pointer"
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {faq.q}
                <ChevronDown
                  className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className="text-sm text-foreground/70 leading-relaxed pb-4"
            >
              {faq.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
