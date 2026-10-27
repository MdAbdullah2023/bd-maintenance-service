"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpenId,
  className,
}) => {
  const [openIds, setOpenIds] = useState<string[]>(
    defaultOpenId ? [defaultOpenId] : [items[0]?.id || ""]
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className={cn("space-y-3.5 divide-y divide-slate-100", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const headerId = `accordion-header-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="pt-3.5 first:pt-0 rounded-xl bg-white border border-slate-200/80 shadow-sm transition-all duration-200 overflow-hidden"
          >
            <h3>
              <button
                type="button"
                id={headerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full px-5 py-4 flex items-center justify-between text-left font-semibold text-brand-navy hover:text-brand-emerald focus:outline-none focus-visible:bg-slate-50 transition-colors gap-4"
              >
                <span className="text-base sm:text-lg font-bengali leading-snug">
                  {item.title}
                </span>
                <span
                  className={cn(
                    "p-1.5 rounded-full bg-slate-50 text-slate-500 transition-transform duration-200 flex-shrink-0",
                    isOpen && "rotate-180 bg-emerald-50 text-brand-emerald"
                  )}
                >
                  <ChevronDown className="w-5 h-5" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className={cn(
                "px-5 pb-5 pt-1 text-brand-text-secondary text-sm sm:text-base leading-relaxed font-bengali border-t border-slate-50",
                !isOpen && "hidden"
              )}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};
