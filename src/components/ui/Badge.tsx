import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "emerald" | "navy" | "amber" | "neutral";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "emerald",
  className,
}) => {
  const variantStyles = {
    emerald: "bg-emerald-50 text-emerald-800 border-emerald-200/70",
    navy: "bg-slate-100 text-brand-navy border-slate-200",
    amber: "bg-amber-50 text-amber-800 border-amber-200",
    neutral: "bg-gray-100 text-gray-700 border-gray-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border tracking-wide transition-colors",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
